"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { FileText, Plus } from "lucide-react";
import { EmptyState, PageHeader, SearchBar } from "@/components/ui";
import { QuoteListItem } from "@/components/QuoteListItem";
import {
  QUOTE_STATUSES,
  STATUS_META,
  cn,
  folio,
  formatMoney,
  type QuoteStatus,
} from "@/lib/utils";
import type { StoreData } from "@/lib/store";

export function QuotesClient({ data }: { data: StoreData }) {
  const { settings: s } = data;
  const quotes = [...data.quotes].sort(
    (a, b) =>
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime() || b.id - a.id,
  );
  const [status, setStatus] = useState<QuoteStatus | "all">("all");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return quotes.filter((q) => {
      if (status !== "all" && q.status !== status) return false;
      if (!term) return true;
      return (
        q.clientName.toLowerCase().includes(term) ||
        (q.clientCompany ?? "").toLowerCase().includes(term) ||
        folio(s.quotePrefix, q.id).toLowerCase().includes(term) ||
        String(q.id) === term
      );
    });
  }, [quotes, status, search, s.quotePrefix]);

  const totalFiltered = filtered.reduce((acc, q) => acc + q.total, 0);
  const counts = QUOTE_STATUSES.reduce(
    (acc, st) => ({ ...acc, [st]: data.quotes.filter((q) => q.status === st).length }),
    {} as Record<QuoteStatus, number>,
  );

  return (
    <main className="pb-nav">
      <PageHeader
        title="Cotizaciones"
        subtitle={`${filtered.length} · ${formatMoney(totalFiltered, s.currency, s.locale)}`}
        right={
          <Link
            href="/cotizaciones/nueva"
            className="press flex h-10 w-10 items-center justify-center rounded-full text-ios-blue"
            aria-label="Nueva cotización"
          >
            <Plus className="h-7 w-7" />
          </Link>
        }
      />

      <div className="space-y-3 px-4 pt-3">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Buscar por cliente o folio"
        />

        <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
          <button
            type="button"
            onClick={() => setStatus("all")}
            className={cn(
              "shrink-0 rounded-full px-3.5 py-1.5 text-sm font-medium",
              status === "all"
                ? "bg-slate-900 text-white"
                : "bg-white text-slate-600 shadow-sm",
            )}
          >
            Todas ({data.quotes.length})
          </button>
          {QUOTE_STATUSES.map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatus(st)}
              className={cn(
                "shrink-0 rounded-full px-3.5 py-1.5 text-sm font-medium",
                status === st
                  ? "bg-slate-900 text-white"
                  : "bg-white text-slate-600 shadow-sm",
              )}
            >
              {STATUS_META[st].label} ({counts[st]})
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            icon={<FileText className="h-7 w-7" />}
            title={data.quotes.length === 0 ? "Sin cotizaciones" : "Nada por aquí"}
            description={
              data.quotes.length === 0
                ? "Toca el botón + para crear tu primera cotización."
                : "No hay cotizaciones con ese filtro."
            }
            action={
              data.quotes.length === 0 ? (
                <Link
                  href="/cotizaciones/nueva"
                  className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-ios-blue px-4 text-sm font-semibold text-white"
                >
                  <Plus className="h-4 w-4" /> Nueva cotización
                </Link>
              ) : null
            }
          />
        ) : (
          <div className="divide-y divide-slate-100 overflow-hidden rounded-2xl shadow-sm">
            {filtered.map((q) => (
              <QuoteListItem
                key={q.id}
                quote={q}
                prefix={s.quotePrefix}
                currency={s.currency}
                locale={s.locale}
              />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
