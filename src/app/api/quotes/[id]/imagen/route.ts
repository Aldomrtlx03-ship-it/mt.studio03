import { getQuoteDesign, getQuoteWithItems, getSettings } from "@/lib/data";
import { jsonError, parseId } from "@/lib/api";
import { renderSheetPng } from "@/lib/sheet";
import { folio } from "@/lib/utils";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };

/** Lámina de la cotización en PNG. Con ?v= se guarda en caché del navegador. */
export async function GET(req: Request, ctx: Ctx) {
  const id = await parseId(ctx.params);
  if (!id) return jsonError("ID inválido.");
  const data = await getQuoteWithItems(id);
  if (!data) return jsonError("Cotización no encontrada.", 404);
  const [s, design] = await Promise.all([getSettings(), getQuoteDesign(id)]);

  const png = await renderSheetPng(data.quote, data.items, s, design);
  const versioned = new URL(req.url).searchParams.has("v");
  return new Response(new Uint8Array(png), {
    headers: {
      "Content-Type": "image/png",
      "Content-Disposition": `inline; filename="${folio(s.quotePrefix, id)}.png"`,
      "Cache-Control": versioned ? "private, max-age=86400" : "no-store",
    },
  });
}
