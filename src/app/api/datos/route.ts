// API de datos del cotizador: lee y guarda todo en Netlify Database.
// GET  /api/datos  -> { revision, data | null }
// PUT  /api/datos  -> body { baseRevision, data, force? } -> { revision }
import { eq } from "drizzle-orm";
import { db } from "../../../../db";
import {
  categories,
  clients,
  products,
  quoteItems,
  quotes,
  settings,
  syncState,
} from "../../../../db/schema";
import { normalizeDesign } from "@/lib/design";
import { unauthorized } from "@/lib/pin";
import type { StoreData } from "@/lib/store";

export const dynamic = "force-dynamic";

const iso = (d: Date | null | undefined) => (d ? d.toISOString() : null);
const toDate = (v: unknown): Date => {
  const d = typeof v === "string" || typeof v === "number" ? new Date(v) : new Date();
  return Number.isNaN(d.getTime()) ? new Date() : d;
};
const toDateOrNull = (v: unknown): Date | null => (v ? toDate(v) : null);
const num = (v: unknown, fallback = 0) => {
  const n = Number(v);
  return Number.isFinite(n) ? n : fallback;
};
const str = (v: unknown, fallback = "") => (typeof v === "string" ? v : fallback);
const strOrNull = (v: unknown) => (typeof v === "string" ? v : null);
const intOrNull = (v: unknown) =>
  v === null || v === undefined || v === "" ? null : Math.trunc(num(v));
const arr = <T>(v: unknown): T[] => (Array.isArray(v) ? (v as T[]) : []);

async function getRevision(): Promise<number | null> {
  const rows = await db.select().from(syncState).where(eq(syncState.id, 1));
  return rows[0]?.revision ?? null;
}

export async function GET(req: Request) {
  const denied = unauthorized(req);
  if (denied) return denied;

  const revision = await getRevision();
  if (revision === null) return Response.json({ revision: 0, data: null });

  const [s, cats, prods, cls, qs, items] = await Promise.all([
    db.select().from(settings).where(eq(settings.id, 1)),
    db.select().from(categories),
    db.select().from(products),
    db.select().from(clients),
    db.select().from(quotes),
    db.select().from(quoteItems),
  ]);

  const settingsRow = s[0];
  const data: Partial<StoreData> = {
    settings: settingsRow
      ? { ...settingsRow, updatedAt: iso(settingsRow.updatedAt)! }
      : undefined,
    categories: cats.map((c) => ({ ...c, createdAt: iso(c.createdAt)! })),
    products: prods.map((p) => ({
      ...p,
      createdAt: iso(p.createdAt)!,
      updatedAt: iso(p.updatedAt)!,
    })),
    clients: cls.map((c) => ({ ...c, createdAt: iso(c.createdAt)! })),
    quotes: qs.map((q) => ({
      ...q,
      validUntil: iso(q.validUntil),
      createdAt: iso(q.createdAt)!,
      updatedAt: iso(q.updatedAt)!,
    })),
    quoteItems: items,
  };
  const maxId = (list: { id: number }[]) => list.reduce((m, x) => Math.max(m, x.id), 0);
  data.counters = {
    category: maxId(cats),
    product: maxId(prods),
    client: maxId(cls),
    quote: maxId(qs),
    quoteItem: maxId(items),
  };

  return Response.json({ revision, data });
}

// Divide en bloques y descarta ids repetidos (se queda con el último).
function chunk<T extends { id: number }>(list: T[], size = 400): T[][] {
  const unique = [...new Map(list.map((x) => [x.id, x])).values()];
  const out: T[][] = [];
  for (let i = 0; i < unique.length; i += size) out.push(unique.slice(i, i + size));
  return out;
}

export async function PUT(req: Request) {
  const denied = unauthorized(req);
  if (denied) return denied;

  let body: { baseRevision?: number; data?: Partial<StoreData>; force?: boolean };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "JSON inválido" }, { status: 400 });
  }
  const data = body.data;
  if (!data || typeof data !== "object" || !data.settings) {
    return Response.json({ error: "Datos incompletos" }, { status: 400 });
  }

  const current = (await getRevision()) ?? 0;
  if (!body.force && num(body.baseRevision, -1) !== current) {
    return Response.json({ error: "conflict", revision: current }, { status: 409 });
  }
  const next = current + 1;

  const st = data.settings;
  const settingsRow = {
    id: 1,
    businessName: str(st.businessName, "Mi Negocio"),
    ownerName: strOrNull(st.ownerName),
    phone: strOrNull(st.phone),
    email: strOrNull(st.email),
    address: strOrNull(st.address),
    website: strOrNull(st.website),
    logoUrl: strOrNull(st.logoUrl),
    currency: str(st.currency, "MXN"),
    locale: str(st.locale, "es-MX"),
    taxRate: num(st.taxRate, 16),
    taxLabel: str(st.taxLabel, "IVA"),
    applyTaxDefault: Boolean(st.applyTaxDefault),
    quotePrefix: str(st.quotePrefix, "COT"),
    validityDays: Math.trunc(num(st.validityDays, 15)),
    terms: strOrNull(st.terms),
    updatedAt: toDate(st.updatedAt),
  };

  const catRows = arr<Record<string, unknown>>(data.categories).map((c) => ({
    id: Math.trunc(num(c.id)),
    name: str(c.name),
    sortOrder: Math.trunc(num(c.sortOrder)),
    createdAt: toDate(c.createdAt),
  }));
  const prodRows = arr<Record<string, unknown>>(data.products).map((p) => ({
    id: Math.trunc(num(p.id)),
    name: str(p.name),
    description: strOrNull(p.description),
    sku: strOrNull(p.sku),
    price: num(p.price),
    unit: str(p.unit, "pza"),
    categoryId: intOrNull(p.categoryId),
    imageUrl: strOrNull(p.imageUrl),
    active: p.active !== false,
    createdAt: toDate(p.createdAt),
    updatedAt: toDate(p.updatedAt),
  }));
  const clientRows = arr<Record<string, unknown>>(data.clients).map((c) => ({
    id: Math.trunc(num(c.id)),
    name: str(c.name),
    company: strOrNull(c.company),
    phone: strOrNull(c.phone),
    email: strOrNull(c.email),
    address: strOrNull(c.address),
    notes: strOrNull(c.notes),
    createdAt: toDate(c.createdAt),
  }));
  const quoteRows = arr<Record<string, unknown>>(data.quotes).map((q) => ({
    id: Math.trunc(num(q.id)),
    clientId: intOrNull(q.clientId),
    clientName: str(q.clientName, "Cliente"),
    clientCompany: strOrNull(q.clientCompany),
    clientPhone: strOrNull(q.clientPhone),
    clientEmail: strOrNull(q.clientEmail),
    status: str(q.status, "borrador"),
    subtotal: num(q.subtotal),
    discountType: str(q.discountType, "percent"),
    discountValue: num(q.discountValue),
    discountAmount: num(q.discountAmount),
    applyTax: Boolean(q.applyTax),
    taxRate: num(q.taxRate),
    taxAmount: num(q.taxAmount),
    total: num(q.total),
    notes: strOrNull(q.notes),
    // undefined: lo envió una versión anterior de la app, que no conoce el diseño
    design:
      q.design === undefined ? undefined : q.design ? normalizeDesign(q.design) : null,
    validUntil: toDateOrNull(q.validUntil),
    createdAt: toDate(q.createdAt),
    updatedAt: toDate(q.updatedAt),
  }));
  const itemRows = arr<Record<string, unknown>>(data.quoteItems).map((it) => ({
    id: Math.trunc(num(it.id)),
    quoteId: Math.trunc(num(it.quoteId)),
    productId: intOrNull(it.productId),
    name: str(it.name),
    description: strOrNull(it.description),
    unit: str(it.unit, "pza"),
    unitPrice: num(it.unitPrice),
    quantity: num(it.quantity, 1),
    total: num(it.total),
    sortOrder: Math.trunc(num(it.sortOrder)),
  }));

  // Reemplaza el contenido completo dentro de una transacción.
  await db.transaction(async (tx) => {
    if (quoteRows.some((q) => q.design === undefined)) {
      const saved = await tx.select({ id: quotes.id, design: quotes.design }).from(quotes);
      const byId = new Map(saved.map((q) => [q.id, q.design]));
      for (const q of quoteRows) if (q.design === undefined) q.design = byId.get(q.id) ?? null;
    }

    await tx.delete(quoteItems);
    await tx.delete(quotes);
    await tx.delete(products);
    await tx.delete(categories);
    await tx.delete(clients);
    await tx.delete(settings);

    await tx.insert(settings).values(settingsRow);
    for (const part of chunk(catRows)) await tx.insert(categories).values(part);
    for (const part of chunk(prodRows)) await tx.insert(products).values(part);
    for (const part of chunk(clientRows)) await tx.insert(clients).values(part);
    for (const part of chunk(quoteRows)) await tx.insert(quotes).values(part);
    for (const part of chunk(itemRows)) await tx.insert(quoteItems).values(part);

    await tx
      .insert(syncState)
      .values({ id: 1, revision: next, updatedAt: new Date() })
      .onConflictDoUpdate({
        target: syncState.id,
        set: { revision: next, updatedAt: new Date() },
      });
  });

  return Response.json({ revision: next });
}
