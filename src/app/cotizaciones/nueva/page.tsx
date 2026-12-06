import type { Metadata } from "next";
import {
  getCategories,
  getClients,
  getProducts,
  getSettings,
} from "@/lib/data";
import { QuoteBuilder } from "@/components/QuoteBuilder";
import { addDays, toDateInputValue } from "@/lib/utils";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Nueva cotización" };

export default async function NewQuotePage({
  searchParams,
}: {
  searchParams: Promise<{ cliente?: string }>;
}) {
  const sp = await searchParams;
  const [products, categories, clients, s] = await Promise.all([
    getProducts({ onlyActive: true }),
    getCategories(),
    getClients(),
    getSettings(),
  ]);

  const clientId = Number(sp.cliente);
  const preselectedClient =
    Number.isInteger(clientId) && clientId > 0
      ? (clients.find((c) => c.id === clientId) ?? null)
      : null;

  return (
    <QuoteBuilder
      products={products}
      categories={categories}
      clients={clients}
      settings={s}
      preselectedClient={preselectedClient}
      defaultValidUntil={toDateInputValue(addDays(new Date(), s.validityDays))}
    />
  );
}
