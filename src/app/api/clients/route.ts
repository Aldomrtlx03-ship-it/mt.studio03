import { NextResponse } from "next/server";
import { db } from "@/db";
import { clients } from "@/db/schema";
import { getClients } from "@/lib/data";
import { jsonError, optStr, readBody, str } from "@/lib/api";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(await getClients());
}

export async function POST(req: Request) {
  const body = await readBody(req);
  const name = str(body.name, 200);
  if (!name) return jsonError("El nombre es obligatorio.");
  const [created] = await db
    .insert(clients)
    .values({
      name,
      company: optStr(body.company, 200),
      phone: optStr(body.phone, 60),
      email: optStr(body.email, 200),
      address: optStr(body.address, 500),
      notes: optStr(body.notes, 2000),
    })
    .returning();
  return NextResponse.json(created, { status: 201 });
}
