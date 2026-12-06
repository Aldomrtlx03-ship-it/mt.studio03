import { NextResponse } from "next/server";
import { db } from "@/db";
import { products } from "@/db/schema";
import { getProducts } from "@/lib/data";
import { jsonError, optInt, optStr, readBody, str } from "@/lib/api";
import { round2, toNumber } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function GET() {
  const list = await getProducts();
  return NextResponse.json(list);
}

export async function POST(req: Request) {
  const body = await readBody(req);
  const name = str(body.name, 200);
  if (!name) return jsonError("El nombre es obligatorio.");

  const [created] = await db
    .insert(products)
    .values({
      name,
      description: optStr(body.description, 1000),
      sku: optStr(body.sku, 60),
      price: Math.max(round2(toNumber(body.price, 0)), 0),
      unit: str(body.unit, 40) || "pza",
      categoryId: optInt(body.categoryId),
      imageUrl: optStr(body.imageUrl, 1000),
      active: body.active !== false,
    })
    .returning();

  return NextResponse.json(created, { status: 201 });
}
