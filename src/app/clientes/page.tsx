"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { loadStore, type StoreData } from "@/lib/store";
import { ClientsClient } from "@/components/ClientsClient";

function ClientsInner() {
  const searchParams = useSearchParams();
  const [data, setData] = useState<StoreData | null>(null);
  useEffect(() => {
    setData(loadStore());
  }, []);
  if (!data) return <main className="pb-nav min-h-dvh bg-ios-bg" />;
  return (
    <ClientsClient
      data={data}
      onReload={() => setData(loadStore())}
      openNew={searchParams.get("nuevo") === "1"}
    />
  );
}

export default function ClientsPage() {
  return (
    <Suspense fallback={<main className="pb-nav min-h-dvh bg-ios-bg" />}>
      <ClientsInner />
    </Suspense>
  );
}
