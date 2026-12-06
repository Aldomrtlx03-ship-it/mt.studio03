import type { Metadata } from "next";
import { getQuotes, getSettings } from "@/lib/data";
import { QuotesClient } from "@/components/QuotesClient";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Cotizaciones" };

export default async function QuotesPage() {
  const [quotes, s] = await Promise.all([getQuotes(), getSettings()]);
  return (
    <QuotesClient
      quotes={quotes}
      prefix={s.quotePrefix}
      currency={s.currency}
      locale={s.locale}
    />
  );
}
