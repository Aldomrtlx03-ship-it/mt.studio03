"use client";

import { useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { STORE_CHANGED_EVENT } from "@/lib/store";
import { uploadPendingPhotos } from "@/lib/photos";
import { pull, pushNow, schedulePush } from "@/lib/sync";

/**
 * Antes de mostrar la app descarga los datos de la base de datos, y después
 * sube cada cambio automáticamente.
 */
export function SyncGate({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [version, setVersion] = useState(0);
  const pathname = usePathname();

  useEffect(() => {
    let done = false;
    const finish = () => {
      if (!done) {
        done = true;
        setReady(true);
      }
    };
    // Si no hay señal, abre con la copia local después de unos segundos.
    const timeout = setTimeout(finish, 6000);
    pull()
      .catch(() => false)
      .then((changed) => {
        if (done && changed) setVersion((v) => v + 1);
        finish();
        void uploadPendingPhotos();
      });
    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    const onChange = () => schedulePush();
    window.addEventListener(STORE_CHANGED_EVENT, onChange);
    const onOnline = () => {
      void pushNow();
      void uploadPendingPhotos();
    };
    window.addEventListener("online", onOnline);
    return () => {
      window.removeEventListener(STORE_CHANGED_EVENT, onChange);
      window.removeEventListener("online", onOnline);
    };
  }, []);

  // Al volver a la app, trae cambios hechos desde otro dispositivo
  // (excepto mientras se edita una cotización, para no perder lo escrito).
  useEffect(() => {
    const onVisible = async () => {
      if (document.visibilityState !== "visible") return;
      if (pathname?.includes("/nueva") || pathname?.includes("/editar")) return;
      void uploadPendingPhotos();
      const changed = await pull().catch(() => false);
      if (changed) setVersion((v) => v + 1);
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => document.removeEventListener("visibilitychange", onVisible);
  }, [pathname]);

  if (!ready) {
    return (
      <main className="flex min-h-dvh items-center justify-center bg-ios-bg">
        <p className="text-sm text-slate-500">Cargando tus datos…</p>
      </main>
    );
  }
  return <div key={version}>{children}</div>;
}
