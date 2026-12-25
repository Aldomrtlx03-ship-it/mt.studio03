import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { Quote } from "@/db/schema";
import { StatusBadge } from "@/components/ui";
import { folio, formatDate, formatMoney } from "@/lib/utils";

export function QuoteListItem({
  quote,
  prefix,
  currency,
  locale,
}: {
  quote: Quote;
  prefix: string;
  currency: string;
  locale: string;
}) {
  return (
    <Link
      href={`/cotizaciones/ver?id=${quote.id}`}
      className="press flex items-center gap-3 bg-white px-4 py-3 active:bg-slate-50"
    >
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-ios-blue">
            {folio(prefix, quote.id)}
          </span>
          <StatusBadge status={quote.status} />
        </div>
        <p className="mt-0.5 truncate text-[15px] font-semibold text-slate-900">
          {quote.clientName}
          {quote.clientCompany ? (
            <span className="font-normal text-slate-500"> · {quote.clientCompany}</span>
          ) : null}
        </p>
        <p className="text-xs text-slate-500">
          {formatDate(quote.createdAt, locale)}
          {quote.validUntil
            ? ` · vence ${formatDate(quote.validUntil, locale)}`
            : ""}
        </p>
      </div>
      <div className="flex items-center gap-1">
        <span className="text-[15px] font-bold text-slate-900">
          {formatMoney(quote.total, currency, locale)}
        </span>
        <ChevronRight className="h-4 w-4 text-slate-300" />
      </div>
    </Link>
  );
}
