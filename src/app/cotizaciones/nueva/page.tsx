"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { loadStore, type StoreData } from "@/lib/store";
import { QuoteBuilder } from "@/components/QuoteBuilder";

function NewInner() {
  const searchParams = useSearchParams();
  const [data, setData] = useState<StoreData | null>(null);
  useEffect(() => {
    setData(loadStore());
  }, []);
  if (!data) return <main className="pb-bar min-h-dvh bg-ios-bg" />;
  const clientId = Number(searchParams.get("cliente"));
  const preselectedClient =
    Number.isInteger(clientId) && clientId > 0
      ? (data.clients.find((c) => c.id === clientId) ?? null)
      : null;
  return <QuoteBuilder data={data} preselectedClient={preselectedClient} />;
}

export default function NewQuotePage() {
  return (
    <Suspense fallback={<main className="pb-bar min-h-dvh bg-ios-bg" />}>
      <NewInner />
    </Suspense>
  );
}
