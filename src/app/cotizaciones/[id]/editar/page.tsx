import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getCategories,
  getClients,
  getProducts,
  getQuoteDesign,
  getQuoteWithItems,
  getSettings,
} from "@/lib/data";
import { QuoteBuilder } from "@/components/QuoteBuilder";
import { addDays, toDateInputValue } from "@/lib/utils";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Editar cotización" };

export default async function EditQuotePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const quoteId = Number(id);
  if (!Number.isInteger(quoteId) || quoteId <= 0) notFound();

  const [data, design, products, categories, clients, s] = await Promise.all([
    getQuoteWithItems(quoteId),
    getQuoteDesign(quoteId),
    getProducts({ onlyActive: true }),
    getCategories(),
    getClients(),
    getSettings(),
  ]);
  if (!data) notFound();

  return (
    <QuoteBuilder
      products={products}
      categories={categories}
      clients={clients}
      settings={s}
      initial={data}
      initialDesign={design}
      defaultValidUntil={toDateInputValue(addDays(new Date(), s.validityDays))}
    />
  );
}
