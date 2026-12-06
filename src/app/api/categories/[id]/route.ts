import { NextResponse } from "next/server";
import { db } from "@/db";
import { categories } from "@/db/schema";
import { eq } from "drizzle-orm";
import { jsonError, parseId, readBody, str } from "@/lib/api";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };

export async function PUT(req: Request, ctx: Ctx) {
  const id = await parseId(ctx.params);
  if (!id) return jsonError("ID inválido.");
  const body = await readBody(req);
  const name = str(body.name, 100);
  if (!name) return jsonError("El nombre es obligatorio.");
  const [updated] = await db
    .update(categories)
    .set({ name })
    .where(eq(categories.id, id))
    .returning();
  if (!updated) return jsonError("Categoría no encontrada.", 404);
  return NextResponse.json(updated);
}

export async function DELETE(_req: Request, ctx: Ctx) {
  const id = await parseId(ctx.params);
  if (!id) return jsonError("ID inválido.");
  const deleted = await db
    .delete(categories)
    .where(eq(categories.id, id))
    .returning({ id: categories.id });
  if (!deleted[0]) return jsonError("Categoría no encontrada.", 404);
  return NextResponse.json({ ok: true });
}
