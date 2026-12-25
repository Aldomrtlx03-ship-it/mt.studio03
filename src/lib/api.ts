import { NextResponse } from "next/server";
import { db } from "@/db";
import { clients, quoteDesigns, quoteItems, quotes } from "@/db/schema";
import { eq } from "drizzle-orm";
import { ensureDesignTable, type SavedDesign } from "@/lib/data";
import { isValidPhoto, normalizeDesign } from "@/lib/design";
import {
  computeTotals,
  isQuoteStatus,
  round2,
  toNumber,
  type DiscountType,
  type QuoteStatus,
} from "@/lib/utils";

export function jsonError(message: string, status = 400) {
  return NextResponse.json({ error: message }, { status });
}

export async function parseId(params: Promise<{ id: string }>) {
  const { id } = await params;
  const n = Number(id);
  if (!Number.isInteger(n) || n <= 0) return null;
  return n;
}

export async function readBody(req: Request): Promise<Record<string, unknown>> {
  try {
    const data = (await req.json()) as unknown;
    if (data && typeof data === "object" && !Array.isArray(data)) {
      return data as Record<string, unknown>;
    }
  } catch {
    // ignore
  }
  return {};
}

export function str(value: unknown, max = 2000): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

export function optStr(value: unknown, max = 2000): string | null {
  const s = str(value, max);
  return s === "" ? null : s;
}

export function optInt(value: unknown): number | null {
  if (value === null || value === undefined || value === "") return null;
  const n = Number(value);
  return Number.isInteger(n) && n > 0 ? n : null;
}

// ---------- Cotizaciones ----------

export interface QuoteItemPayload {
  productId: number | null;
  name: string;
  description: string | null;
  unit: string;
  unitPrice: number;
  quantity: number;
}

export interface QuotePayload {
  clientId: number | null;
  clientName: string;
  clientCompany: string | null;
  clientPhone: string | null;
  clientEmail: string | null;
  saveClient: boolean;
  status: QuoteStatus;
  discountType: DiscountType;
  discountValue: number;
  applyTax: boolean;
  taxRate: number;
  notes: string | null;
  validUntil: Date | null;
  /** undefined = no tocar el diseño guardado */
  design?: SavedDesign;
  items: QuoteItemPayload[];
}

export function parseQuotePayload(
  body: Record<string, unknown>,
): { ok: true; data: QuotePayload } | { ok: false; error: string } {
  const rawItems = Array.isArray(body.items) ? body.items : [];
  const items: QuoteItemPayload[] = [];
  for (const raw of rawItems) {
    if (!raw || typeof raw !== "object") continue;
    const r = raw as Record<string, unknown>;
    const name = str(r.name, 300);
    if (!name) continue;
    const quantity = Math.max(toNumber(r.quantity, 1), 0);
    const unitPrice = Math.max(toNumber(r.unitPrice, 0), 0);
    items.push({
      productId: optInt(r.productId),
      name,
      description: optStr(r.description, 1000),
      unit: str(r.unit, 40) || "pza",
      unitPrice: round2(unitPrice),
      quantity: round2(quantity),
    });
  }
  if (items.length === 0) {
    return { ok: false, error: "Agrega al menos una partida a la cotización." };
  }

  const clientName = str(body.clientName, 200) || "Cliente";
  const discountType: DiscountType =
    body.discountType === "amount" ? "amount" : "percent";
  const status: QuoteStatus = isQuoteStatus(body.status)
    ? body.status
    : "borrador";

  let validUntil: Date | null = null;
  if (typeof body.validUntil === "string" && body.validUntil.trim()) {
    const d = new Date(body.validUntil.length <= 10 ? `${body.validUntil}T12:00:00` : body.validUntil);
    if (!Number.isNaN(d.getTime())) validUntil = d;
  }

  let design: SavedDesign | undefined;
  if (body.design && typeof body.design === "object") {
    const photo = body.photo ?? null;
    if (photo !== null && !isValidPhoto(photo)) {
      return { ok: false, error: "La imagen del diseño no es válida o es muy pesada." };
    }
    design = { data: normalizeDesign(body.design), photo };
  }

  return {
    ok: true,
    data: {
      clientId: optInt(body.clientId),
      clientName,
      clientCompany: optStr(body.clientCompany, 200),
      clientPhone: optStr(body.clientPhone, 60),
      clientEmail: optStr(body.clientEmail, 200),
      saveClient: body.saveClient === true,
      status,
      discountType,
      discountValue: Math.max(round2(toNumber(body.discountValue, 0)), 0),
      applyTax: body.applyTax !== false,
      taxRate: Math.max(round2(toNumber(body.taxRate, 0)), 0),
      notes: optStr(body.notes, 3000),
      validUntil,
      design,
      items,
    },
  };
}

/** Crea (si quoteId es null) o reemplaza por completo una cotización y sus partidas. */
export async function saveQuote(payload: QuotePayload, quoteId: number | null) {
  const totals = computeTotals(
    payload.items,
    payload.discountType,
    payload.discountValue,
    payload.applyTax,
    payload.taxRate,
  );

  if (payload.design) await ensureDesignTable();

  return db.transaction(async (tx) => {
    let clientId = payload.clientId;

    if (!clientId && payload.saveClient && payload.clientName !== "Cliente") {
      const [created] = await tx
        .insert(clients)
        .values({
          name: payload.clientName,
          company: payload.clientCompany,
          phone: payload.clientPhone,
          email: payload.clientEmail,
        })
        .returning({ id: clients.id });
      clientId = created.id;
    }

    const values = {
      clientId,
      clientName: payload.clientName,
      clientCompany: payload.clientCompany,
      clientPhone: payload.clientPhone,
      clientEmail: payload.clientEmail,
      status: payload.status,
      subtotal: totals.subtotal,
      discountType: payload.discountType,
      discountValue: payload.discountValue,
      discountAmount: totals.discountAmount,
      applyTax: payload.applyTax,
      taxRate: payload.taxRate,
      taxAmount: totals.taxAmount,
      total: totals.total,
      notes: payload.notes,
      validUntil: payload.validUntil,
      updatedAt: new Date(),
    };

    let id: number;
    if (quoteId) {
      const updated = await tx
        .update(quotes)
        .set(values)
        .where(eq(quotes.id, quoteId))
        .returning({ id: quotes.id });
      if (!updated[0]) throw new Error("NOT_FOUND");
      id = updated[0].id;
      await tx.delete(quoteItems).where(eq(quoteItems.quoteId, id));
    } else {
      const inserted = await tx
        .insert(quotes)
        .values(values)
        .returning({ id: quotes.id });
      id = inserted[0].id;
    }

    await tx.insert(quoteItems).values(
      payload.items.map((it, index) => ({
        quoteId: id,
        productId: it.productId,
        name: it.name,
        description: it.description,
        unit: it.unit,
        unitPrice: it.unitPrice,
        quantity: it.quantity,
        total: round2(it.unitPrice * it.quantity),
        sortOrder: index,
      })),
    );

    if (payload.design) {
      await tx
        .insert(quoteDesigns)
        .values({ quoteId: id, ...payload.design })
        .onConflictDoUpdate({
          target: quoteDesigns.quoteId,
          set: payload.design,
        });
    }

    return { id, ...totals };
  });
}
