import { NextResponse } from "next/server";
import { getQuotes } from "@/lib/data";
import { jsonError, parseQuotePayload, readBody, saveQuote } from "@/lib/api";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const list = await getQuotes({
    status: url.searchParams.get("status") ?? undefined,
    q: url.searchParams.get("q") ?? undefined,
  });
  return NextResponse.json(list);
}

export async function POST(req: Request) {
  const body = await readBody(req);
  const parsed = parseQuotePayload(body);
  if (!parsed.ok) return jsonError(parsed.error);
  try {
    const result = await saveQuote(parsed.data, null);
    return NextResponse.json(result, { status: 201 });
  } catch (err) {
    console.error(err);
    return jsonError("No se pudo guardar la cotización.", 500);
  }
}
