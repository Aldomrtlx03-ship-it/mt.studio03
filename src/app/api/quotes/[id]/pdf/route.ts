import { getQuoteDesign, getQuoteWithItems, getSettings } from "@/lib/data";
import { jsonError, parseId } from "@/lib/api";
import { buildQuotePdf } from "@/lib/pdf";
import { folio } from "@/lib/utils";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };

export async function GET(req: Request, ctx: Ctx) {
  const id = await parseId(ctx.params);
  if (!id) return jsonError("ID inválido.");
  const data = await getQuoteWithItems(id);
  if (!data) return jsonError("Cotización no encontrada.", 404);
  const [s, design] = await Promise.all([getSettings(), getQuoteDesign(id)]);

  const bytes = await buildQuotePdf(data.quote, data.items, s, design);
  const filename = `${folio(s.quotePrefix, id)}.pdf`;
  const download = new URL(req.url).searchParams.get("download") === "1";

  return new Response(new Uint8Array(bytes), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `${download ? "attachment" : "inline"}; filename="${filename}"`,
      "Cache-Control": "no-store",
    },
  });
}
