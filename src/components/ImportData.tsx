"use client";

import { useState } from "react";
import { Button, Field, Input, toast } from "@/components/ui";
import { STORAGE_KEY, type StoreData } from "@/lib/store";
import { apiFetch, pushNow } from "@/lib/sync";

/** Copia los datos de la app anterior. Reemplaza lo que haya en esta. */
export function ImportData() {
  const [url, setUrl] = useState("");
  const [busy, setBusy] = useState(false);

  const run = async () => {
    setBusy(true);
    try {
      const res = await apiFetch("/api/importar", "POST", { url });
      const body = (await res.json()) as { data?: Partial<StoreData>; error?: string };
      const d = body.data;
      if (!res.ok || !d) throw new Error(body.error || "No se pudieron traer los datos.");
      if (!d.settings || ![d.products, d.clients, d.quotes, d.quoteItems].every(Array.isArray)) {
        throw new Error("Los datos de la app anterior están incompletos.");
      }
      const summary = `${d.quotes!.length} cotizaciones, ${d.clients!.length} clientes y ${d.products!.length} productos`;
      if (
        !confirm(
          `Se encontraron ${summary}.\n\nReemplazarán TODO lo que hay ahora en esta app. ¿Continuar?`,
        )
      )
        return;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(d));
      await pushNow();
      window.location.assign("/");
    } catch (err) {
      toast(err instanceof Error ? err.message : "No se pudieron traer los datos.", "error");
    } finally {
      setBusy(false);
    }
  };

  return (
    <details className="mb-6 rounded-2xl bg-white px-3.5 py-3 shadow-sm">
      <summary className="cursor-pointer text-sm font-semibold text-ios-blue">
        Traer mis datos de la app anterior
      </summary>
      <div className="mt-3 space-y-3">
        <Field
          label="Enlace de la app anterior"
          hint="Copia clientes, catálogo, cotizaciones y ajustes. La app anterior no cambia. Las fotos de los diseños no se copian."
        >
          <Input
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://….netlify.app"
            inputMode="url"
            autoCapitalize="none"
            autoCorrect="off"
          />
        </Field>
        <Button type="button" variant="secondary" full loading={busy} disabled={!url.trim()} onClick={run}>
          Traer datos
        </Button>
      </div>
    </details>
  );
}
