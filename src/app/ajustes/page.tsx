"use client";

import { useEffect, useState } from "react";
import { loadStore, type StoreData } from "@/lib/store";
import { SettingsForm } from "@/components/SettingsForm";
import { ImportData } from "@/components/ImportData";
import { PageHeader } from "@/components/ui";

export default function SettingsPage() {
  const [data, setData] = useState<StoreData | null>(null);
  useEffect(() => {
    setData(loadStore());
  }, []);
  if (!data) return <main className="pb-nav min-h-dvh bg-ios-bg" />;
  return (
    <main className="pb-nav">
      <PageHeader title="Ajustes" subtitle="Datos de tu negocio" back="/" />
      <div className="px-4 pt-4">
        <SettingsForm
          settings={data.settings}
          onSaved={() => setData(loadStore())}
        />
        <ImportData />
      </div>
    </main>
  );
}
