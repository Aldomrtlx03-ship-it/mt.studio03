import { NextResponse } from "next/server";
import { db } from "@/db";
import { categories } from "@/db/schema";
import { getCategories } from "@/lib/data";
import { jsonError, readBody, str } from "@/lib/api";
import { sql } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(await getCategories());
}

export async function POST(req: Request) {
  const body = await readBody(req);
  const name = str(body.name, 100);
  if (!name) return jsonError("El nombre es obligatorio.");

  const [maxRow] = await db
    .select({ max: sql<number>`coalesce(max(${categories.sortOrder}), 0)::int` })
    .from(categories);

  const [created] = await db
    .insert(categories)
    .values({ name, sortOrder: (maxRow?.max ?? 0) + 1 })
    .returning();
  return NextResponse.json(created, { status: 201 });
}
