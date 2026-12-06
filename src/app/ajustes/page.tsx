import type { Metadata } from "next";
import { getSettings } from "@/lib/data";
import { SettingsForm } from "@/components/SettingsForm";
import { PageHeader } from "@/components/ui";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Ajustes" };

export default async function SettingsPage() {
  const s = await getSettings();
  return (
    <main className="pb-nav">
      <PageHeader title="Ajustes" subtitle="Datos de tu negocio" back="/" />
      <div className="px-4 pt-4">
        <SettingsForm settings={s} />
      </div>
    </main>
  );
}
