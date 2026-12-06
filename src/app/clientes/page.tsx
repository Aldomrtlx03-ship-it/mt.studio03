import type { Metadata } from "next";
import { getClients } from "@/lib/data";
import { ClientsClient } from "@/components/ClientsClient";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Clientes" };

export default async function ClientsPage({
  searchParams,
}: {
  searchParams: Promise<{ nuevo?: string }>;
}) {
  const sp = await searchParams;
  const clients = await getClients();
  return <ClientsClient clients={clients} openNew={sp.nuevo === "1"} />;
}
