import type { Quote, QuoteItem, Settings } from "@/db/schema";
import { StatusBadge } from "@/components/ui";
import {
  folio,
  formatDate,
  formatMoney,
  formatNumber,
} from "@/lib/utils";

export function QuoteDocument({
  quote,
  items,
  settings: s,
}: {
  quote: Quote;
  items: QuoteItem[];
  settings: Settings;
}) {
  const money = (n: number) => formatMoney(n, s.currency, s.locale);

  return (
    <article className="print-area overflow-hidden rounded-3xl bg-white shadow-sm">
      {/* Encabezado */}
      <div className="border-b border-slate-100 px-5 pt-5 pb-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-start gap-3">
            {s.logoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={s.logoUrl}
                alt=""
                className="h-12 w-12 shrink-0 rounded-xl object-contain"
              />
            ) : null}
            <div className="min-w-0">
              <p className="truncate text-lg font-bold text-slate-900">
                {s.businessName}
              </p>
              <div className="text-xs leading-relaxed text-slate-500">
                {s.ownerName ? <p>{s.ownerName}</p> : null}
                {s.phone ? <p>Tel: {s.phone}</p> : null}
                {s.email ? <p>{s.email}</p> : null}
                {s.website ? <p>{s.website}</p> : null}
                {s.address ? <p>{s.address}</p> : null}
              </div>
            </div>
          </div>
          <div className="shrink-0 text-right">
            <p className="text-xs font-semibold uppercase tracking-wider text-ios-blue">
              Cotización
            </p>
            <p className="text-xl font-bold text-slate-900">
              {folio(s.quotePrefix, quote.id)}
            </p>
            <div className="mt-1">
              <StatusBadge status={quote.status} />
            </div>
          </div>
        </div>
      </div>

      {/* Datos */}
      <div className="grid grid-cols-2 gap-4 border-b border-slate-100 px-5 py-4 text-sm">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Cliente
          </p>
          <p className="mt-0.5 font-semibold text-slate-900">{quote.clientName}</p>
          <div className="text-xs leading-relaxed text-slate-500">
            {quote.clientCompany ? <p>{quote.clientCompany}</p> : null}
            {quote.clientPhone ? <p>Tel: {quote.clientPhone}</p> : null}
            {quote.clientEmail ? <p>{quote.clientEmail}</p> : null}
          </div>
        </div>
        <div className="text-right">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Fecha
          </p>
          <p className="mt-0.5 font-semibold text-slate-900">
            {formatDate(quote.createdAt, s.locale)}
          </p>
          {quote.validUntil ? (
            <>
              <p className="mt-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Válida hasta
              </p>
              <p className="mt-0.5 font-semibold text-slate-900">
                {formatDate(quote.validUntil, s.locale)}
              </p>
            </>
          ) : null}
        </div>
      </div>

      {/* Partidas */}
      <div className="px-5 py-2">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-[11px] uppercase tracking-wider text-slate-400">
              <th className="py-2 text-left font-semibold">Concepto</th>
              <th className="py-2 text-right font-semibold">Cant.</th>
              <th className="py-2 text-right font-semibold">Importe</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {items.map((it) => (
              <tr key={it.id} className="align-top">
                <td className="py-2.5 pr-2">
                  <p className="font-medium text-slate-900">{it.name}</p>
                  {it.description ? (
                    <p className="text-xs text-slate-500">{it.description}</p>
                  ) : null}
                  <p className="text-xs text-slate-400">
                    {money(it.unitPrice)} / {it.unit}
                  </p>
                </td>
                <td className="whitespace-nowrap py-2.5 text-right tabular-nums text-slate-700">
                  {formatNumber(it.quantity, s.locale)}
                </td>
                <td className="whitespace-nowrap py-2.5 pl-2 text-right font-semibold tabular-nums text-slate-900">
                  {money(it.total)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Totales */}
      <div className="border-t border-slate-100 px-5 py-4">
        <dl className="ml-auto max-w-xs space-y-1 text-sm">
          <div className="flex justify-between">
            <dt className="text-slate-500">Subtotal</dt>
            <dd className="font-medium tabular-nums text-slate-900">
              {money(quote.subtotal)}
            </dd>
          </div>
          {quote.discountAmount > 0 ? (
            <div className="flex justify-between">
              <dt className="text-slate-500">
                Descuento
                {quote.discountType === "percent"
                  ? ` (${formatNumber(quote.discountValue, s.locale)}%)`
                  : ""}
              </dt>
              <dd className="font-medium tabular-nums text-emerald-600">
                - {money(quote.discountAmount)}
              </dd>
            </div>
          ) : null}
          {quote.applyTax ? (
            <div className="flex justify-between">
              <dt className="text-slate-500">
                {s.taxLabel} ({formatNumber(quote.taxRate, s.locale)}%)
              </dt>
              <dd className="font-medium tabular-nums text-slate-900">
                {money(quote.taxAmount)}
              </dd>
            </div>
          ) : null}
          <div className="flex justify-between border-t border-slate-200 pt-2">
            <dt className="text-base font-bold text-slate-900">Total</dt>
            <dd className="text-xl font-bold tabular-nums text-slate-900">
              {money(quote.total)}
            </dd>
          </div>
          <p className="text-right text-[11px] text-slate-400">
            Moneda: {s.currency}
          </p>
        </dl>
      </div>

      {(quote.notes || s.terms) && (
        <div className="space-y-3 border-t border-slate-100 bg-slate-50/60 px-5 py-4 text-xs leading-relaxed text-slate-600">
          {quote.notes ? (
            <div>
              <p className="mb-0.5 font-semibold uppercase tracking-wider text-slate-400">
                Notas
              </p>
              <p className="whitespace-pre-line">{quote.notes}</p>
            </div>
          ) : null}
          {s.terms ? (
            <div>
              <p className="mb-0.5 font-semibold uppercase tracking-wider text-slate-400">
                Términos y condiciones
              </p>
              <p className="whitespace-pre-line">{s.terms}</p>
            </div>
          ) : null}
        </div>
      )}
    </article>
  );
}
