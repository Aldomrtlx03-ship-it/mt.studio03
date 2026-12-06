import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getQuoteWithItems, getSettings } from "@/lib/data";
import { PageHeader } from "@/components/ui";
import { QuoteDocument } from "@/components/QuoteDocument";
import { QuoteActions } from "@/components/QuoteActions";
import { folio } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const s = await getSettings();
  return { title: folio(s.quotePrefix, Number(id) || 0) };
}

export default async function QuoteDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const quoteId = Number(id);
  if (!Number.isInteger(quoteId) || quoteId <= 0) notFound();

  const [data, s] = await Promise.all([getQuoteWithItems(quoteId), getSettings()]);
  if (!data) notFound();
  const { quote, items } = data;

  return (
    <main className="pb-nav">
      <PageHeader
        title={folio(s.quotePrefix, quote.id)}
        subtitle={quote.clientName}
        back="/cotizaciones"
      />
      <div className="space-y-4 px-4 pt-4">
        <QuoteActions
          quote={quote}
          prefix={s.quotePrefix}
          currency={s.currency}
          locale={s.locale}
          businessName={s.businessName}
        />
        <QuoteDocument quote={quote} items={items} settings={s} />
        <p className="no-print px-2 text-center text-xs text-slate-400">
          Creada el{" "}
          {new Intl.DateTimeFormat(s.locale, {
            dateStyle: "long",
            timeStyle: "short",
          }).format(quote.createdAt)}
        </p>
      </div>
    </main>
  );
}
