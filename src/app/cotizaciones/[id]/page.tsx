import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getQuoteWithItems, getSettings } from "@/lib/data";
import { PageHeader } from "@/components/ui";
import { QuoteDocument } from "@/components/QuoteDocument";
import { QuoteActions } from "@/components/QuoteActions";
import { folio, formatMoney } from "@/lib/utils";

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
  // La versión cambia al editar la cotización o los ajustes y renueva la caché.
  const sheetUrl = `/api/quotes/${quote.id}/imagen?v=${quote.updatedAt.getTime()}-${s.updatedAt.getTime()}`;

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
          sheetUrl={sheetUrl}
          prefix={s.quotePrefix}
          currency={s.currency}
          locale={s.locale}
          businessName={s.businessName}
        />
        <a
          href={sheetUrl}
          target="_blank"
          rel="noreferrer"
          className="print-area block overflow-hidden rounded-2xl bg-white shadow-sm"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={sheetUrl}
            alt={`Cotización ${folio(s.quotePrefix, quote.id)} para ${quote.clientName}, total ${formatMoney(quote.total, s.currency, s.locale)}`}
            width={1536}
            height={1024}
            className="h-auto w-full"
          />
        </a>
        <details className="no-print">
          <summary className="cursor-pointer px-2 py-1 text-center text-sm font-semibold text-ios-blue">
            Ver detalle de partidas y cliente
          </summary>
          <div className="mt-3">
            <QuoteDocument quote={quote} items={items} settings={s} />
          </div>
        </details>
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
