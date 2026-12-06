import type { Metadata } from "next";
import { getCategories, getProducts, getSettings } from "@/lib/data";
import { CatalogClient } from "@/components/CatalogClient";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Catálogo" };

export default async function CatalogPage({
  searchParams,
}: {
  searchParams: Promise<{ nuevo?: string }>;
}) {
  const sp = await searchParams;
  const [products, categories, s] = await Promise.all([
    getProducts(),
    getCategories(),
    getSettings(),
  ]);

  return (
    <CatalogClient
      products={products}
      categories={categories}
      currency={s.currency}
      locale={s.locale}
      openNew={sp.nuevo === "1"}
    />
  );
}
