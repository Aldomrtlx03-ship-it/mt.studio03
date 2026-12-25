"use client";

import { useSyncExternalStore } from "react";
import { getSyncStatus, pushNow, subscribeSync, type SyncStatus } from "@/lib/sync";

const LABELS: Record<SyncStatus, { text: string; cls: string }> = {
  synced: { text: "Guardado en la base de datos", cls: "bg-emerald-50 text-emerald-800" },
  syncing: { text: "Sincronizando…", cls: "bg-slate-100 text-slate-600" },
  pending: { text: "Guardando cambios…", cls: "bg-slate-100 text-slate-600" },
  offline: {
    text: "Sin conexión: los cambios se subirán al volver la señal",
    cls: "bg-amber-50 text-amber-800",
  },
  error: { text: "No se pudo guardar en la base de datos", cls: "bg-red-50 text-red-700" },
};

let snapshot = getSyncStatus();
const subscribe = (cb: () => void) =>
  subscribeSync(() => {
    snapshot = getSyncStatus();
    cb();
  });

export function SyncStatusBadge() {
  const { status, lastSyncedAt } = useSyncExternalStore(
    subscribe,
    () => snapshot,
    () => snapshot,
  );
  const info = LABELS[status];
  return (
    <div className={`rounded-2xl px-4 py-3 text-[13px] leading-snug ${info.cls}`}>
      <div className="flex items-center justify-between gap-3">
        <span>
          <b>{info.text}</b>
          {status === "synced" && lastSyncedAt ? (
            <span className="block text-xs opacity-80">
              Última sincronización:{" "}
              {new Date(lastSyncedAt).toLocaleTimeString("es-MX", {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
          ) : null}
        </span>
        {status === "offline" || status === "error" ? (
          <button
            type="button"
            onClick={() => void pushNow()}
            className="shrink-0 rounded-full bg-white/70 px-3 py-1 text-xs font-semibold"
          >
            Reintentar
          </button>
        ) : null}
      </div>
      <p className="mt-1 text-xs opacity-80">
        Tu catálogo de costos, clientes y cotizaciones se guardan en tu base de datos, así no se
        pierden si borras Safari o cambias de teléfono.
      </p>
    </div>
  );
}
