import { db } from "@/db";
import {
  settings,
  categories,
  products,
  clients,
  quotes,
  quoteItems,
  quoteDesigns,
  type Settings,
  type Product,
  type Category,
  type Client,
  type Quote,
  type QuoteItem,
} from "@/db/schema";
import { and, asc, desc, eq, gte, ilike, or, sql, type SQL } from "drizzle-orm";
import { isQuoteStatus } from "@/lib/utils";
import { normalizeDesign, type QuoteDesign } from "@/lib/design";

export type ProductWithCategory = Product & { categoryName: string | null };

export async function getSettings(): Promise<Settings> {
  const rows = await db.select().from(settings).orderBy(asc(settings.id)).limit(1);
  if (rows[0]) return rows[0];
  const inserted = await db
    .insert(settings)
    .values({ businessName: "Mi Negocio" })
    .returning();
  return inserted[0];
}

export async function getCategories(): Promise<Category[]> {
  return db
    .select()
    .from(categories)
    .orderBy(asc(categories.sortOrder), asc(categories.name));
}

export async function getProducts(opts?: {
  onlyActive?: boolean;
}): Promise<ProductWithCategory[]> {
  const rows = await db
    .select({
      product: products,
      categoryName: categories.name,
    })
    .from(products)
    .leftJoin(categories, eq(products.categoryId, categories.id))
    .where(opts?.onlyActive ? eq(products.active, true) : undefined)
    .orderBy(asc(products.name));
  return rows.map((r) => ({ ...r.product, categoryName: r.categoryName }));
}

export async function getClients(): Promise<Client[]> {
  return db.select().from(clients).orderBy(asc(clients.name));
}

export async function getClientById(id: number): Promise<Client | null> {
  const rows = await db.select().from(clients).where(eq(clients.id, id)).limit(1);
  return rows[0] ?? null;
}

export async function getQuotes(filters?: {
  status?: string;
  q?: string;
}): Promise<Quote[]> {
  const conditions: Array<SQL | undefined> = [];
  if (filters?.status && isQuoteStatus(filters.status)) {
    conditions.push(eq(quotes.status, filters.status));
  }
  if (filters?.q && filters.q.trim()) {
    const term = `%${filters.q.trim()}%`;
    conditions.push(
      or(
        ilike(quotes.clientName, term),
        ilike(quotes.clientCompany, term),
        sql`cast(${quotes.id} as text) ilike ${term}`,
      ),
    );
  }
  return db
    .select()
    .from(quotes)
    .where(conditions.length ? and(...conditions) : undefined)
    .orderBy(desc(quotes.createdAt), desc(quotes.id));
}

let designTable: Promise<void> | null = null;

/** Crea la tabla de diseños si la base aún no la tiene (no toca datos existentes). */
export function ensureDesignTable(): Promise<void> {
  designTable ??= (async () => {
    const exists = async () => {
      const res = await db.execute<{ ok: boolean }>(
        sql`select to_regclass('quote_designs') is not null as ok`,
      );
      return res.rows[0]?.ok === true;
    };
    if (await exists()) return;
    try {
      await db.execute(sql`
        create table if not exists quote_designs (
          quote_id integer primary key references quotes(id) on delete cascade,
          data jsonb not null,
          photo text
        )`);
    } catch (err) {
      // Otra petición pudo crearla al mismo tiempo
      if (!(await exists())) throw err;
    }
  })().catch((err) => {
    designTable = null;
    throw err;
  });
  return designTable;
}

export interface SavedDesign {
  data: QuoteDesign;
  photo: string | null;
}

export async function getQuoteDesign(id: number): Promise<SavedDesign | null> {
  await ensureDesignTable();
  const rows = await db
    .select()
    .from(quoteDesigns)
    .where(eq(quoteDesigns.quoteId, id))
    .limit(1);
  return rows[0]
    ? { data: normalizeDesign(rows[0].data), photo: rows[0].photo }
    : null;
}

export async function getQuoteWithItems(
  id: number,
): Promise<{ quote: Quote; items: QuoteItem[] } | null> {
  const rows = await db.select().from(quotes).where(eq(quotes.id, id)).limit(1);
  const quote = rows[0];
  if (!quote) return null;
  const items = await db
    .select()
    .from(quoteItems)
    .where(eq(quoteItems.quoteId, id))
    .orderBy(asc(quoteItems.sortOrder), asc(quoteItems.id));
  return { quote, items };
}

export async function getDashboardStats() {
  const now = new Date();
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);

  const [monthRow] = await db
    .select({
      count: sql<number>`count(*)::int`,
      amount: sql<number>`coalesce(sum(${quotes.total}), 0)::float`,
    })
    .from(quotes)
    .where(gte(quotes.createdAt, monthStart));

  const [acceptedRow] = await db
    .select({
      count: sql<number>`count(*)::int`,
      amount: sql<number>`coalesce(sum(${quotes.total}), 0)::float`,
    })
    .from(quotes)
    .where(eq(quotes.status, "aceptada"));

  const [pendingRow] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(quotes)
    .where(or(eq(quotes.status, "borrador"), eq(quotes.status, "enviada")));

  const [productRow] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(products)
    .where(eq(products.active, true));

  const [clientRow] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(clients);

  const recent = await db
    .select()
    .from(quotes)
    .orderBy(desc(quotes.createdAt), desc(quotes.id))
    .limit(6);

  return {
    monthCount: monthRow?.count ?? 0,
    monthAmount: monthRow?.amount ?? 0,
    acceptedCount: acceptedRow?.count ?? 0,
    acceptedAmount: acceptedRow?.amount ?? 0,
    pendingCount: pendingRow?.count ?? 0,
    productCount: productRow?.count ?? 0,
    clientCount: clientRow?.count ?? 0,
    recent,
  };
}
