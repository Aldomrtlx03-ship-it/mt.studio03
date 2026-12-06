import { NextResponse } from "next/server";
import { db } from "@/db";
import { settings } from "@/db/schema";
import { eq } from "drizzle-orm";
import { getSettings } from "@/lib/data";
import { jsonError, optStr, readBody, str } from "@/lib/api";
import { round2, toNumber } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(await getSettings());
}

export async function PUT(req: Request) {
  const current = await getSettings();
  const body = await readBody(req);
  const businessName = str(body.businessName, 200);
  if (!businessName) return jsonError("El nombre del negocio es obligatorio.");

  const currency = str(body.currency, 3).toUpperCase() || "MXN";
  const validityDays = Math.min(
    Math.max(Math.round(toNumber(body.validityDays, 15)), 1),
    365,
  );

  const [updated] = await db
    .update(settings)
    .set({
      businessName,
      ownerName: optStr(body.ownerName, 200),
      phone: optStr(body.phone, 60),
      email: optStr(body.email, 200),
      address: optStr(body.address, 500),
      website: optStr(body.website, 300),
      logoUrl: optStr(body.logoUrl, 1000),
      currency: currency.length === 3 ? currency : "MXN",
      locale: str(body.locale, 20) || "es-MX",
      taxRate: Math.min(Math.max(round2(toNumber(body.taxRate, 16)), 0), 100),
      taxLabel: str(body.taxLabel, 30) || "IVA",
      applyTaxDefault: body.applyTaxDefault !== false,
      quotePrefix: (str(body.quotePrefix, 10) || "COT").toUpperCase(),
      validityDays,
      terms: optStr(body.terms, 3000),
      updatedAt: new Date(),
    })
    .where(eq(settings.id, current.id))
    .returning();

  return NextResponse.json(updated);
}
