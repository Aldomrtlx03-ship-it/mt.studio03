import { NextResponse } from "next/server";
import { db } from "@/db";
import { quotes } from "@/db/schema";
import { eq } from "drizzle-orm";
import { getQuoteDesign, getQuoteWithItems } from "@/lib/data";
import {
  jsonError,
  parseId,
  parseQuotePayload,
  readBody,
  saveQuote,
} from "@/lib/api";
import { isQuoteStatus } from "@/lib/utils";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };

export async function GET(_req: Request, ctx: Ctx) {
  const id = await parseId(ctx.params);
  if (!id) return jsonError("ID inválido.");
  const data = await getQuoteWithItems(id);
  if (!data) return jsonError("Cotización no encontrada.", 404);
  return NextResponse.json(data);
}

/** Reemplaza por completo la cotización (edición). */
export async function PUT(req: Request, ctx: Ctx) {
  const id = await parseId(ctx.params);
  if (!id) return jsonError("ID inválido.");
  const body = await readBody(req);
  const parsed = parseQuotePayload(body);
  if (!parsed.ok) return jsonError(parsed.error);
  try {
    const result = await saveQuote(parsed.data, id);
    return NextResponse.json(result);
  } catch (err) {
    if (err instanceof Error && err.message === "NOT_FOUND") {
      return jsonError("Cotización no encontrada.", 404);
    }
    console.error(err);
    return jsonError("No se pudo actualizar la cotización.", 500);
  }
}

/** Cambios parciales: estatus. */
export async function PATCH(req: Request, ctx: Ctx) {
  const id = await parseId(ctx.params);
  if (!id) return jsonError("ID inválido.");
  const body = await readBody(req);
  if (!isQuoteStatus(body.status)) return jsonError("Estatus inválido.");
  const [updated] = await db
    .update(quotes)
    .set({ status: body.status, updatedAt: new Date() })
    .where(eq(quotes.id, id))
    .returning();
  if (!updated) return jsonError("Cotización no encontrada.", 404);
  return NextResponse.json(updated);
}

/** Duplicar la cotización como nuevo borrador. */
export async function POST(_req: Request, ctx: Ctx) {
  const id = await parseId(ctx.params);
  if (!id) return jsonError("ID inválido.");
  const data = await getQuoteWithItems(id);
  if (!data) return jsonError("Cotización no encontrada.", 404);
  const { quote, items } = data;
  const design = await getQuoteDesign(id);
  const result = await saveQuote(
    {
      clientId: quote.clientId,
      clientName: quote.clientName,
      clientCompany: quote.clientCompany,
      clientPhone: quote.clientPhone,
      clientEmail: quote.clientEmail,
      saveClient: false,
      status: "borrador",
      discountType: quote.discountType === "amount" ? "amount" : "percent",
      discountValue: quote.discountValue,
      applyTax: quote.applyTax,
      taxRate: quote.taxRate,
      notes: quote.notes,
      validUntil: null,
      design: design ?? undefined,
      items: items.map((it) => ({
        productId: it.productId,
        name: it.name,
        description: it.description,
        unit: it.unit,
        unitPrice: it.unitPrice,
        quantity: it.quantity,
      })),
    },
    null,
  );
  return NextResponse.json(result, { status: 201 });
}

export async function DELETE(_req: Request, ctx: Ctx) {
  const id = await parseId(ctx.params);
  if (!id) return jsonError("ID inválido.");
  const deleted = await db
    .delete(quotes)
    .where(eq(quotes.id, id))
    .returning({ id: quotes.id });
  if (!deleted[0]) return jsonError("Cotización no encontrada.", 404);
  return NextResponse.json({ ok: true });
}
