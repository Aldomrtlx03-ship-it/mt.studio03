"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  FilePlus2,
  Package,
  PackagePlus,
  Settings as SettingsIcon,
  TrendingUp,
  UserPlus,
} from "lucide-react";
import { loadStore, getDashboardStats, type StoreData } from "@/lib/store";
import { formatMoney } from "@/lib/utils";
import { QuoteListItem } from "@/components/QuoteListItem";
import { InstallHint } from "@/components/InstallHint";
import { EmptyState } from "@/components/ui";

export default function HomePage() {
  const [data, setData] = useState<StoreData | null>(null);

  useEffect(() => {
    setData(loadStore());
  }, []);

  if (!data) {
    return <main className="pb-nav min-h-dvh bg-ios-bg" />;
  }

  const s = data.settings;
  const stats = getDashboardStats(data);
  const money = (n: number) => formatMoney(n, s.currency, s.locale);

  return (
    <main className="pb-nav">
      <header className="safe-top px-4 pt-4">
        <div className="flex items-start justify-between gap-3 pt-3">
          <div className="min-w-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/marca/logo-horizontal.png"
              alt="Martel Estudio"
              width={909}
              height={331}
              className="mb-3 h-14 w-auto"
            />
            <p className="text-sm text-slate-500">Hola 👋</p>
            <h1 className="truncate text-[26px] font-bold tracking-tight text-slate-900">
              {s.businessName}
            </h1>
            <p className="mt-0.5 text-xs text-slate-400">
              Tus datos se guardan en tu base de datos
            </p>
          </div>
          <Link
            href="/ajustes"
            className="press flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-slate-600 shadow-sm"
            aria-label="Ajustes"
          >
            <SettingsIcon className="h-5 w-5" />
          </Link>
        </div>
      </header>

      <div className="mt-4 space-y-4 px-4">
        <InstallHint />

        <Link
          href="/cotizaciones/nueva"
          className="press flex items-center gap-4 rounded-3xl bg-gradient-to-br from-ios-blue to-ios-blue-dark p-5 text-white shadow-lg shadow-blue-500/25"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20">
            <FilePlus2 className="h-6 w-6" />
          </div>
          <div className="flex-1">
            <p className="text-lg font-bold leading-tight">Nueva cotización</p>
            <p className="text-sm text-blue-100">
              Elige productos del catálogo y comparte en segundos
            </p>
          </div>
          <ArrowRight className="h-5 w-5" />
        </Link>

        <section className="grid grid-cols-2 gap-3">
          <StatCard
            icon={<TrendingUp className="h-4 w-4" />}
            label="Cotizado este mes"
            value={money(stats.monthAmount)}
            sub={`${stats.monthCount} cotización${stats.monthCount === 1 ? "" : "es"}`}
            tone="blue"
          />
          <StatCard
            icon={<CheckCircle2 className="h-4 w-4" />}
            label="Aceptadas"
            value={money(stats.acceptedAmount)}
            sub={`${stats.acceptedCount} en total`}
            tone="green"
          />
          <StatCard
            icon={<Clock className="h-4 w-4" />}
            label="Pendientes"
            value={String(stats.pendingCount)}
            sub="borradores y enviadas"
            tone="amber"
          />
          <StatCard
            icon={<Package className="h-4 w-4" />}
            label="Catálogo"
            value={String(stats.productCount)}
            sub={`${stats.clientCount} cliente${stats.clientCount === 1 ? "" : "s"}`}
            tone="slate"
          />
        </section>

        <section className="grid grid-cols-2 gap-3">
          <Link
            href="/catalogo?nuevo=1"
            className="press flex items-center gap-3 rounded-2xl bg-white p-3.5 shadow-sm"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
              <PackagePlus className="h-5 w-5" />
            </span>
            <span className="text-sm font-semibold text-slate-800">
              Agregar producto
            </span>
          </Link>
          <Link
            href="/clientes?nuevo=1"
            className="press flex items-center gap-3 rounded-2xl bg-white p-3.5 shadow-sm"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <UserPlus className="h-5 w-5" />
            </span>
            <span className="text-sm font-semibold text-slate-800">
              Agregar cliente
            </span>
          </Link>
        </section>

        <section>
          <div className="mb-2 flex items-center justify-between px-1">
            <h2 className="text-base font-bold text-slate-900">
              Cotizaciones recientes
            </h2>
            <Link href="/cotizaciones" className="text-sm font-medium text-ios-blue">
              Ver todas
            </Link>
          </div>
          {stats.recent.length === 0 ? (
            <EmptyState
              icon={<FilePlus2 className="h-7 w-7" />}
              title="Aún no tienes cotizaciones"
              description="Crea tu primera cotización en menos de un minuto."
              action={
                <Link
                  href="/cotizaciones/nueva"
                  className="inline-flex h-10 items-center rounded-xl bg-ios-blue px-4 text-sm font-semibold text-white"
                >
                  Crear cotización
                </Link>
              }
            />
          ) : (
            <div className="divide-y divide-slate-100 overflow-hidden rounded-2xl shadow-sm">
              {stats.recent.map((q) => (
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
        </section>
      </div>
    </main>
  );
}

function StatCard({
  icon,
  label,
  value,
  sub,
  tone,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  sub: string;
  tone: "blue" | "green" | "amber" | "slate";
}) {
  const tones = {
    blue: "bg-blue-50 text-ios-blue",
    green: "bg-emerald-50 text-emerald-600",
    amber: "bg-amber-50 text-amber-600",
    slate: "bg-slate-100 text-slate-600",
  };
  return (
    <div className="rounded-2xl bg-white p-3.5 shadow-sm">
      <div className="flex items-center gap-2">
        <span className={`flex h-7 w-7 items-center justify-center rounded-lg ${tones[tone]}`}>
          {icon}
        </span>
        <span className="text-xs font-medium text-slate-500">{label}</span>
      </div>
      <p className="mt-2 truncate text-xl font-bold tracking-tight text-slate-900">
        {value}
      </p>
      <p className="text-xs text-slate-400">{sub}</p>
    </div>
  );
}
