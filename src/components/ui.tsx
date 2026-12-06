"use client";

import Link from "next/link";
import {
  useEffect,
  useState,
  type ButtonHTMLAttributes,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from "react";
import { ChevronLeft, Loader2, Search, X } from "lucide-react";
import { cn, STATUS_META, isQuoteStatus } from "@/lib/utils";

/* ---------------- Encabezado de página ---------------- */
export function PageHeader({
  title,
  subtitle,
  back,
  right,
}: {
  title: string;
  subtitle?: string;
  back?: string;
  right?: ReactNode;
}) {
  return (
    <header className="no-print sticky top-0 z-30 border-b border-slate-200/70 bg-ios-bg/85 backdrop-blur-xl safe-top">
      <div className="flex min-h-[3.25rem] items-center gap-2 px-3 py-2">
        {back ? (
          <Link
            href={back}
            className="press -ml-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-ios-blue"
            aria-label="Regresar"
          >
            <ChevronLeft className="h-7 w-7" />
          </Link>
        ) : null}
        <div className="min-w-0 flex-1 px-1">
          <h1 className="truncate text-[22px] font-bold tracking-tight text-slate-900">
            {title}
          </h1>
          {subtitle ? (
            <p className="truncate text-xs text-slate-500">{subtitle}</p>
          ) : null}
        </div>
        {right ? <div className="flex shrink-0 items-center gap-1">{right}</div> : null}
      </div>
    </header>
  );
}

/* ---------------- Botones ---------------- */
type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "danger" | "ghost" | "success";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  full?: boolean;
};

export function Button({
  variant = "primary",
  size = "md",
  loading,
  full,
  className,
  children,
  disabled,
  ...rest
}: ButtonProps) {
  const variants: Record<NonNullable<ButtonProps["variant"]>, string> = {
    primary: "bg-ios-blue text-white shadow-sm shadow-blue-500/20",
    secondary: "bg-white text-slate-900 border border-slate-200",
    danger: "bg-rose-50 text-rose-600",
    ghost: "bg-transparent text-ios-blue",
    success: "bg-emerald-600 text-white",
  };
  const sizes: Record<NonNullable<ButtonProps["size"]>, string> = {
    sm: "h-9 px-3 text-sm rounded-xl",
    md: "h-11 px-4 text-[15px] rounded-2xl",
    lg: "h-13 px-5 text-base rounded-2xl",
  };
  return (
    <button
      className={cn(
        "press inline-flex items-center justify-center gap-2 font-semibold transition disabled:opacity-50",
        variants[variant],
        sizes[size],
        full && "w-full",
        className,
      )}
      disabled={disabled || loading}
      {...rest}
    >
      {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
      {children}
    </button>
  );
}

/* ---------------- Campos ---------------- */
export const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-[16px] text-slate-900 placeholder:text-slate-400 outline-none focus:border-ios-blue focus:ring-2 focus:ring-blue-100";

export function Field({
  label,
  hint,
  children,
  className,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <label className={cn("block", className)}>
      <span className="mb-1 block text-[13px] font-medium text-slate-600">
        {label}
      </span>
      {children}
      {hint ? <span className="mt-1 block text-xs text-slate-400">{hint}</span> : null}
    </label>
  );
}

export function Input({
  className,
  ...rest
}: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(inputClass, className)} {...rest} />;
}

export function Textarea({
  className,
  ...rest
}: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(inputClass, "min-h-[88px] resize-y", className)}
      {...rest}
    />
  );
}

export function Select({
  className,
  children,
  ...rest
}: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select className={cn(inputClass, "appearance-none", className)} {...rest}>
      {children}
    </select>
  );
}

export function Toggle({
  checked,
  onChange,
  label,
  description,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
  description?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className="flex w-full items-center justify-between gap-3 py-1 text-left"
      role="switch"
      aria-checked={checked}
    >
      <span>
        <span className="block text-[15px] font-medium text-slate-900">
          {label}
        </span>
        {description ? (
          <span className="block text-xs text-slate-500">{description}</span>
        ) : null}
      </span>
      <span
        className={cn(
          "relative inline-flex h-[31px] w-[51px] shrink-0 items-center rounded-full transition-colors",
          checked ? "bg-emerald-500" : "bg-slate-300",
        )}
      >
        <span
          className={cn(
            "absolute left-[2px] h-[27px] w-[27px] rounded-full bg-white shadow transition-transform",
            checked ? "translate-x-5" : "translate-x-0",
          )}
        />
      </span>
    </button>
  );
}

export function SearchBar({
  value,
  onChange,
  placeholder = "Buscar",
  autoFocus,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  autoFocus?: boolean;
}) {
  return (
    <div className="relative">
      <Search className="pointer-events-none absolute left-3 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-slate-400" />
      <input
        type="search"
        value={value}
        autoFocus={autoFocus}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl bg-slate-200/70 py-2.5 pl-9 pr-9 text-[16px] text-slate-900 placeholder:text-slate-500 outline-none focus:bg-white focus:ring-2 focus:ring-blue-100"
      />
      {value ? (
        <button
          type="button"
          onClick={() => onChange("")}
          className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-slate-400"
          aria-label="Limpiar búsqueda"
        >
          <X className="h-4 w-4" />
        </button>
      ) : null}
    </div>
  );
}

/* ---------------- Hoja inferior (bottom sheet) ---------------- */
export function Sheet({
  open,
  onClose,
  title,
  children,
  footer,
  tall,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  footer?: ReactNode;
  tall?: boolean;
}) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <button
        type="button"
        aria-label="Cerrar"
        onClick={onClose}
        className="animate-fade-in absolute inset-0 bg-black/40"
      />
      <div
        role="dialog"
        aria-modal="true"
        className={cn(
          "animate-sheet-up relative flex w-full max-w-lg flex-col rounded-t-3xl bg-ios-bg shadow-2xl",
          tall ? "h-[92dvh]" : "max-h-[92dvh]",
        )}
      >
        <div className="mx-auto mt-2 h-1.5 w-10 shrink-0 rounded-full bg-slate-300" />
        <div className="flex shrink-0 items-center justify-between px-4 pb-2 pt-2">
          <h2 className="text-lg font-bold text-slate-900">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-200 text-slate-600"
            aria-label="Cerrar"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-4">{children}</div>
        {footer ? (
          <div className="shrink-0 border-t border-slate-200 bg-white px-4 pt-3 pb-3 safe-bottom">
            {footer}
          </div>
        ) : null}
      </div>
    </div>
  );
}

/* ---------------- Varios ---------------- */
export function StatusBadge({ status }: { status: string }) {
  const meta = isQuoteStatus(status) ? STATUS_META[status] : null;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold",
        meta?.badge ?? "bg-slate-100 text-slate-600",
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", meta?.dot ?? "bg-slate-400")} />
      {meta?.label ?? status}
    </span>
  );
}

export function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white/60 px-6 py-12 text-center">
      {icon ? (
        <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-ios-blue">
          {icon}
        </div>
      ) : null}
      <h3 className="text-base font-semibold text-slate-900">{title}</h3>
      {description ? (
        <p className="mt-1 max-w-xs text-sm text-slate-500">{description}</p>
      ) : null}
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}

export function Card({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl bg-white shadow-[0_1px_2px_rgba(16,24,40,0.06)]",
        className,
      )}
    >
      {children}
    </div>
  );
}

/* ---------------- Toasts ---------------- */
type ToastDetail = { message: string; kind?: "success" | "error" };

export function toast(message: string, kind: ToastDetail["kind"] = "success") {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent<ToastDetail>("app:toast", { detail: { message, kind } }),
  );
}

export function Toaster() {
  const [items, setItems] = useState<Array<ToastDetail & { id: number }>>([]);

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<ToastDetail>).detail;
      const id = Date.now() + Math.random();
      setItems((prev) => [...prev, { ...detail, id }]);
      setTimeout(() => {
        setItems((prev) => prev.filter((t) => t.id !== id));
      }, 2600);
    };
    window.addEventListener("app:toast", handler);
    return () => window.removeEventListener("app:toast", handler);
  }, []);

  if (items.length === 0) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[60] flex flex-col items-center gap-2 px-4 pt-[calc(env(safe-area-inset-top)+0.75rem)]">
      {items.map((t) => (
        <div
          key={t.id}
          className={cn(
            "animate-fade-in rounded-2xl px-4 py-2.5 text-sm font-medium shadow-lg",
            t.kind === "error"
              ? "bg-rose-600 text-white"
              : "bg-slate-900 text-white",
          )}
        >
          {t.message}
        </div>
      ))}
    </div>
  );
}

/* ---------------- Fetch helper ---------------- */
export async function api<T = unknown>(
  url: string,
  init?: RequestInit & { json?: unknown },
): Promise<T> {
  const { json, ...rest } = init ?? {};
  const res = await fetch(url, {
    ...rest,
    headers: {
      ...(json !== undefined ? { "Content-Type": "application/json" } : {}),
      ...(rest.headers ?? {}),
    },
    body: json !== undefined ? JSON.stringify(json) : rest.body,
  });
  const data = (await res.json().catch(() => ({}))) as T & { error?: string };
  if (!res.ok) {
    throw new Error(data?.error || "Ocurrió un error. Intenta de nuevo.");
  }
  return data;
}
