// Utilidades compartidas (cliente y servidor). Sin dependencias de base de datos.

export type DiscountType = "percent" | "amount";
export type QuoteStatus = "borrador" | "enviada" | "aceptada" | "rechazada";

export const QUOTE_STATUSES: QuoteStatus[] = [
  "borrador",
  "enviada",
  "aceptada",
  "rechazada",
];

export const STATUS_META: Record<
  QuoteStatus,
  { label: string; badge: string; dot: string }
> = {
  borrador: {
    label: "Borrador",
    badge: "bg-slate-100 text-slate-700",
    dot: "bg-slate-400",
  },
  enviada: {
    label: "Enviada",
    badge: "bg-blue-50 text-blue-700",
    dot: "bg-blue-500",
  },
  aceptada: {
    label: "Aceptada",
    badge: "bg-emerald-50 text-emerald-700",
    dot: "bg-emerald-500",
  },
  rechazada: {
    label: "Rechazada",
    badge: "bg-rose-50 text-rose-700",
    dot: "bg-rose-500",
  },
};

export function isQuoteStatus(value: unknown): value is QuoteStatus {
  return (
    typeof value === "string" && (QUOTE_STATUSES as string[]).includes(value)
  );
}

export const UNITS = [
  "pza",
  "servicio",
  "hora",
  "día",
  "m",
  "m²",
  "m³",
  "kg",
  "lt",
  "paquete",
  "kit",
  "mes",
  "visita",
  "lote",
];

export function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

export function toNumber(value: unknown, fallback = 0): number {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && value.trim() !== "") {
    const n = Number(value.replace(/,/g, ""));
    if (Number.isFinite(n)) return n;
  }
  return fallback;
}

export interface DraftItem {
  key: string;
  productId: number | null;
  name: string;
  description: string;
  unit: string;
  unitPrice: number;
  quantity: number;
}

export interface Totals {
  subtotal: number;
  discountAmount: number;
  taxAmount: number;
  total: number;
}

export function lineTotal(item: { unitPrice: number; quantity: number }) {
  return round2(toNumber(item.unitPrice) * toNumber(item.quantity));
}

export function computeTotals(
  items: Array<{ unitPrice: number; quantity: number }>,
  discountType: DiscountType,
  discountValue: number,
  applyTax: boolean,
  taxRate: number,
): Totals {
  const subtotal = round2(items.reduce((acc, it) => acc + lineTotal(it), 0));
  let discountAmount = 0;
  if (discountType === "percent") {
    const pct = Math.min(Math.max(toNumber(discountValue), 0), 100);
    discountAmount = round2((subtotal * pct) / 100);
  } else {
    discountAmount = Math.min(
      Math.max(round2(toNumber(discountValue)), 0),
      subtotal,
    );
  }
  const base = round2(subtotal - discountAmount);
  const taxAmount = applyTax ? round2((base * toNumber(taxRate)) / 100) : 0;
  const total = round2(base + taxAmount);
  return { subtotal, discountAmount, taxAmount, total };
}

export function formatMoney(
  amount: number,
  currency = "MXN",
  locale = "es-MX",
): string {
  try {
    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(toNumber(amount));
  } catch {
    return `$${toNumber(amount).toFixed(2)}`;
  }
}

export function formatNumber(n: number, locale = "es-MX"): string {
  try {
    return new Intl.NumberFormat(locale, { maximumFractionDigits: 2 }).format(
      toNumber(n),
    );
  } catch {
    return String(n);
  }
}

export function formatDate(
  value: Date | string | null | undefined,
  locale = "es-MX",
  opts: Intl.DateTimeFormatOptions = {
    day: "numeric",
    month: "short",
    year: "numeric",
  },
): string {
  if (!value) return "—";
  const d = typeof value === "string" ? new Date(value) : value;
  if (Number.isNaN(d.getTime())) return "—";
  try {
    return new Intl.DateTimeFormat(locale, opts).format(d);
  } catch {
    return d.toLocaleDateString();
  }
}

export function folio(prefix: string, id: number): string {
  return `${prefix || "COT"}-${String(id).padStart(4, "0")}`;
}

export function addDays(date: Date, days: number): Date {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

export function toDateInputValue(value: Date | string | null | undefined) {
  if (!value) return "";
  const d = typeof value === "string" ? new Date(value) : value;
  if (Number.isNaN(d.getTime())) return "";
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function initials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");
}

export function digitsOnly(phone: string | null | undefined): string {
  return (phone ?? "").replace(/\D/g, "");
}

export function newKey(): string {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}
