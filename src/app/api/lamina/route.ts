// Dibuja la lámina de una cotización en PNG. Los datos llegan del teléfono y
// no se guardan aquí.
import type { Quote, QuoteItem, Settings } from "@/db/schema";
import { isValidPhoto, normalizeDesign } from "@/lib/design";
import { unauthorized } from "@/lib/pin";
import { renderSheetPng } from "@/lib/sheet";

export const dynamic = "force-dynamic";

const MAX_BODY = 3_000_000;

type Raw = Record<string, unknown>;
const obj = (v: unknown): Raw => (v && typeof v === "object" ? (v as Raw) : {});
const str = (v: unknown, max = 200) => (typeof v === "string" ? v.slice(0, max) : "");
const num = (v: unknown) => (Number.isFinite(Number(v)) ? Number(v) : 0);

export async function POST(req: Request) {
  const denied = unauthorized(req);
  if (denied) return denied;

  const invalid = (error: string, status = 400) => Response.json({ error }, { status });
  if (Number(req.headers.get("content-length")) > MAX_BODY) return invalid("Muy grande", 413);
  const raw = await req.text();
  if (raw.length > MAX_BODY) return invalid("Muy grande", 413);
  let body: Raw;
  try {
    body = obj(JSON.parse(raw));
  } catch {
    return invalid("JSON inválido");
  }
  if (body.photo && !isValidPhoto(body.photo)) return invalid("Foto inválida");

  const q = obj(body.quote);
  const s = obj(body.settings);
  const quote = {
    id: Math.trunc(num(q.id)),
    clientName: str(q.clientName),
    subtotal: num(q.subtotal),
    discountType: str(q.discountType),
    discountValue: num(q.discountValue),
    discountAmount: num(q.discountAmount),
    applyTax: q.applyTax === true,
    taxRate: num(q.taxRate),
    taxAmount: num(q.taxAmount),
    total: num(q.total),
    notes: str(q.notes, 1000),
  } as Quote;
  const items = (Array.isArray(body.items) ? body.items.slice(0, 500) : []).map((v) => {
    const it = obj(v);
    return {
      name: str(it.name),
      unit: str(it.unit, 30),
      quantity: num(it.quantity),
      total: num(it.total),
    } as QuoteItem;
  });
  const settings = {
    currency: str(s.currency, 3) || "MXN",
    locale: str(s.locale, 20) || "es-MX",
    taxLabel: str(s.taxLabel, 30),
    quotePrefix: str(s.quotePrefix, 20),
  } as Settings;

  try {
    const png = await renderSheetPng({
      quote,
      items,
      settings,
      design: body.design ? normalizeDesign(body.design) : null,
      photo: (body.photo as string | undefined) || null,
      createdLabel: str(body.createdLabel, 60),
      validLabel: str(body.validLabel, 60),
    });
    return new Response(new Uint8Array(png), {
      headers: { "Content-Type": "image/png", "Cache-Control": "no-store" },
    });
  } catch (err) {
    console.error("No se pudo dibujar la lámina:", err instanceof Error ? err.message : err);
    return invalid("No se pudo dibujar la lámina", 500);
  }
}
