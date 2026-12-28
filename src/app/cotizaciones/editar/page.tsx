"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { loadStore, getQuoteWithItems, type StoreData } from "@/lib/store";
import { QuoteBuilder } from "@/components/QuoteBuilder";
import { PageHeader } from "@/components/ui";

function EditInner() {
  const searchParams = useSearchParams();
  const id = Number(searchParams.get("id"));
  const [data, setData] = useState<StoreData | null>(null);

  useEffect(() => {
    setData(loadStore());
  }, []);

  if (!data) return <main className="pb-bar min-h-dvh bg-ios-bg" />;

  const found = Number.isInteger(id) ? getQuoteWithItems(data, id) : null;
  if (!found) {
    return (
      <main className="pb-nav">
        <PageHeader title="Editar cotización" back="/cotizaciones" />
        <div className="px-4 pt-10 text-center text-slate-500">
          <p>No se encontró esta cotización.</p>
          <Link href="/cotizaciones" className="mt-3 inline-block text-ios-blue font-medium">
            Volver a cotizaciones
          </Link>
        </div>
      </main>
    );
  }

  return <QuoteBuilder data={data} initial={found} />;
}

export default function EditQuotePage() {
  return (
    <Suspense fallback={<main className="pb-bar min-h-dvh bg-ios-bg" />}>
      <EditInner />
    </Suspense>
  );
}
