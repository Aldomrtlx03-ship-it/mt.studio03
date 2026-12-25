"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { loadStore, type StoreData } from "@/lib/store";
import { CatalogClient } from "@/components/CatalogClient";

function CatalogInner() {
  const searchParams = useSearchParams();
  const [data, setData] = useState<StoreData | null>(null);
  useEffect(() => {
    setData(loadStore());
  }, []);
  if (!data) return <main className="pb-nav min-h-dvh bg-ios-bg" />;
  return (
    <CatalogClient
      data={data}
      onReload={() => setData(loadStore())}
      openNew={searchParams.get("nuevo") === "1"}
    />
  );
}

export default function CatalogPage() {
  return (
    <Suspense fallback={<main className="pb-nav min-h-dvh bg-ios-bg" />}>
      <CatalogInner />
    </Suspense>
  );
}
