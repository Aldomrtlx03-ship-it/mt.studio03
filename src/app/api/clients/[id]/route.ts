import { NextResponse } from "next/server";
import { db } from "@/db";
import { clients } from "@/db/schema";
import { eq } from "drizzle-orm";
import { jsonError, optStr, parseId, readBody, str } from "@/lib/api";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };

export async function PUT(req: Request, ctx: Ctx) {
  const id = await parseId(ctx.params);
  if (!id) return jsonError("ID inválido.");
  const body = await readBody(req);
  const name = str(body.name, 200);
  if (!name) return jsonError("El nombre es obligatorio.");
  const [updated] = await db
    .update(clients)
    .set({
      name,
      company: optStr(body.company, 200),
      phone: optStr(body.phone, 60),
      email: optStr(body.email, 200),
      address: optStr(body.address, 500),
      notes: optStr(body.notes, 2000),
    })
    .where(eq(clients.id, id))
    .returning();
  if (!updated) return jsonError("Cliente no encontrado.", 404);
  return NextResponse.json(updated);
}

export async function DELETE(_req: Request, ctx: Ctx) {
  const id = await parseId(ctx.params);
  if (!id) return jsonError("ID inválido.");
  const deleted = await db
    .delete(clients)
    .where(eq(clients.id, id))
    .returning({ id: clients.id });
  if (!deleted[0]) return jsonError("Cliente no encontrado.", 404);
  return NextResponse.json({ ok: true });
}
