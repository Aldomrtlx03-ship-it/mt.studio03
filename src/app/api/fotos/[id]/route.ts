// Fotos de las láminas, una por id.
// GET /api/fotos/:id -> { data }    PUT /api/fotos/:id <- { data }
import { eq } from "drizzle-orm";
import { db } from "../../../../../db";
import { quotePhotos } from "../../../../../db/schema";
import { isPhotoId, isValidPhoto } from "@/lib/design";
import { unauthorized } from "@/lib/pin";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };

export async function GET(req: Request, ctx: Ctx) {
  const denied = unauthorized(req);
  if (denied) return denied;
  const { id } = await ctx.params;
  if (!isPhotoId(id)) return Response.json({ error: "ID inválido" }, { status: 400 });
  const rows = await db.select().from(quotePhotos).where(eq(quotePhotos.id, id));
  if (!rows[0]) return Response.json({ error: "No existe" }, { status: 404 });
  return Response.json({ data: rows[0].data });
}

export async function PUT(req: Request, ctx: Ctx) {
  const denied = unauthorized(req);
  if (denied) return denied;
  const { id } = await ctx.params;
  const body = (await req.json().catch(() => null)) as { data?: unknown } | null;
  if (!isPhotoId(id) || !isValidPhoto(body?.data)) {
    return Response.json({ error: "Foto inválida" }, { status: 400 });
  }
  // Las fotos no cambian: si ya existe, el envío anterior sí llegó.
  await db.insert(quotePhotos).values({ id, data: body.data }).onConflictDoNothing();
  return Response.json({ ok: true });
}
