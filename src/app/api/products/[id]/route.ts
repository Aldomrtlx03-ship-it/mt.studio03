import { NextResponse } from "next/server";
import { db } from "@/db";
import { products } from "@/db/schema";
import { eq } from "drizzle-orm";
import { jsonError, optInt, optStr, parseId, readBody, str } from "@/lib/api";
import { round2, toNumber } from "@/lib/utils";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };

export async function PUT(req: Request, ctx: Ctx) {
  const id = await parseId(ctx.params);
  if (!id) return jsonError("ID inválido.");
  const body = await readBody(req);
  const name = str(body.name, 200);
  if (!name) return jsonError("El nombre es obligatorio.");

  const [updated] = await db
    .update(products)
    .set({
      name,
      description: optStr(body.description, 1000),
      sku: optStr(body.sku, 60),
      price: Math.max(round2(toNumber(body.price, 0)), 0),
      unit: str(body.unit, 40) || "pza",
      categoryId: optInt(body.categoryId),
      imageUrl: optStr(body.imageUrl, 1000),
      active: body.active !== false,
      updatedAt: new Date(),
    })
    .where(eq(products.id, id))
    .returning();

  if (!updated) return jsonError("Producto no encontrado.", 404);
  return NextResponse.json(updated);
}

export async function DELETE(_req: Request, ctx: Ctx) {
  const id = await parseId(ctx.params);
  if (!id) return jsonError("ID inválido.");
  const deleted = await db
    .delete(products)
    .where(eq(products.id, id))
    .returning({ id: products.id });
  if (!deleted[0]) return jsonError("Producto no encontrado.", 404);
  return NextResponse.json({ ok: true });
}
