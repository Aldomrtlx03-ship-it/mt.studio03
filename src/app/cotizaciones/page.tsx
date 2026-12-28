"use client";

import { useEffect, useState } from "react";
import { loadStore, type StoreData } from "@/lib/store";
import { QuotesClient } from "@/components/QuotesClient";

export default function QuotesPage() {
  const [data, setData] = useState<StoreData | null>(null);
  useEffect(() => {
    setData(loadStore());
  }, []);
  if (!data) return <main className="pb-nav min-h-dvh bg-ios-bg" />;
  return <QuotesClient data={data} />;
}
