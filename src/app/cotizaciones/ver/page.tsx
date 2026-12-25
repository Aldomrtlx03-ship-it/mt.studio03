"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { loadStore, getQuoteWithItems, type StoreData } from "@/lib/store";
import { PageHeader } from "@/components/ui";
import { QuoteDocument } from "@/components/QuoteDocument";
import { QuoteActions } from "@/components/QuoteActions";
import type { Quote, QuoteItem, Settings } from "@/db/schema";
import { useSheet } from "@/lib/use-sheet";
import { folio, formatDate, formatMoney } from "@/lib/utils";

function QuoteBody({
  quote,
  items,
  settings: s,
  onChanged,
}: {
  quote: Quote;
  items: QuoteItem[];
  settings: Settings;
  onChanged: () => void;
}) {
  const { sheet, retry } = useSheet(quote, items, s);
  const detail = <QuoteDocument quote={quote} items={items} settings={s} />;

  return (
    <>
      <QuoteActions
        quote={quote}
        items={items}
        settings={s}
        sheet={sheet}
        onChanged={onChanged}
      />
      {sheet === null ? (
        <>
          <p className="no-print rounded-2xl bg-amber-50 px-4 py-3 text-sm text-amber-900">
            No se pudo cargar el diseño; revisa tu conexión. Mientras tanto, el PDF sale con el
            formato sencillo.{" "}
            <button type="button" onClick={retry} className="font-semibold text-ios-blue">
              Reintentar
            </button>
          </p>
          {detail}
        </>
      ) : (
        <>
          {sheet ? (
            <a
              href={sheet.url}
              target="_blank"
              rel="noreferrer"
              className="print-area block overflow-hidden rounded-2xl bg-white shadow-sm"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={sheet.url}
                alt={`Cotización ${folio(s.quotePrefix, quote.id)} para ${quote.clientName}, total ${formatMoney(quote.total, s.currency, s.locale)}`}
                width={1536}
                height={1024}
                className="h-auto w-full"
              />
            </a>
          ) : (
            <div className="flex aspect-[3/2] w-full items-center justify-center rounded-2xl bg-white text-sm text-slate-500 shadow-sm">
              Preparando el diseño…
            </div>
          )}
          {sheet?.photoMissing ? (
            <p className="no-print rounded-2xl bg-amber-50 px-4 py-3 text-sm text-amber-900">
              La foto de esta cotización todavía no se ha subido desde el otro dispositivo. Ábrelo
              con internet para que termine de subirse.
            </p>
          ) : null}
          <details className="no-print">
            <summary className="cursor-pointer px-2 py-1 text-center text-sm font-semibold text-ios-blue">
              Ver detalle de partidas y cliente
            </summary>
            <div className="mt-3">{detail}</div>
          </details>
        </>
      )}
    </>
  );
}

function ViewInner() {
  const searchParams = useSearchParams();
  const id = Number(searchParams.get("id"));
  const [data, setData] = useState<StoreData | null>(null);

  useEffect(() => {
    setData(loadStore());
  }, [id]); // al duplicar se navega a otra cotización en esta misma página

  if (!data) return <main className="pb-nav min-h-dvh bg-ios-bg" />;

  const found = Number.isInteger(id) ? getQuoteWithItems(data, id) : null;
  if (!found) {
    return (
      <main className="pb-nav">
        <PageHeader title="Cotización" back="/cotizaciones" />
        <div className="px-4 pt-10 text-center text-slate-500">
          <p>No se encontró esta cotización.</p>
          <Link href="/cotizaciones" className="mt-3 inline-block text-ios-blue font-medium">
            Volver a cotizaciones
          </Link>
        </div>
      </main>
    );
  }

  const { quote, items } = found;
  const s = data.settings;

  return (
    <main className="pb-nav">
      <PageHeader
        title={folio(s.quotePrefix, quote.id)}
        subtitle={quote.clientName}
        back="/cotizaciones"
      />
      <div className="space-y-4 px-4 pt-4">
        <QuoteBody
          quote={quote}
          items={items}
          settings={s}
          onChanged={() => setData(loadStore())}
        />
        <p className="no-print px-2 text-center text-xs text-slate-400">
          Creada el{" "}
          {formatDate(quote.createdAt, s.locale, {
            dateStyle: "long",
            timeStyle: "short",
          } as Intl.DateTimeFormatOptions)}
        </p>
      </div>
    </main>
  );
}

export default function QuoteViewPage() {
  return (
    <Suspense fallback={<main className="pb-nav min-h-dvh bg-ios-bg" />}>
      <ViewInner />
    </Suspense>
  );
}
