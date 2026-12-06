"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronRight, Share, X } from "lucide-react";

const KEY = "cotizador:install-hint-dismissed";

export function InstallHint() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(KEY)) return;
      const ua = navigator.userAgent;
      const isIOS =
        /iPhone|iPad|iPod/.test(ua) ||
        (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
      const standalone =
        window.matchMedia("(display-mode: standalone)").matches ||
        (navigator as Navigator & { standalone?: boolean }).standalone === true;
      if (isIOS && !standalone) setShow(true);
    } catch {
      // ignore
    }
  }, []);

  if (!show) return null;

  return (
    <div className="relative rounded-2xl border border-blue-100 bg-blue-50 p-3.5 pr-10 text-sm text-blue-900">
      <button
        type="button"
        onClick={() => {
          localStorage.setItem(KEY, "1");
          setShow(false);
        }}
        className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full text-blue-400"
        aria-label="Cerrar aviso"
      >
        <X className="h-4 w-4" />
      </button>
      <p className="font-semibold">Instala la app en tu iPhone</p>
      <p className="mt-0.5 text-[13px] leading-snug text-blue-800">
        En Safari toca{" "}
        <Share className="inline h-4 w-4 align-text-bottom" /> <b>Compartir</b>{" "}
        y luego <b>“Agregar a pantalla de inicio”</b>. Se abrirá a pantalla
        completa como una app nativa.
      </p>
      <Link
        href="/instalar"
        className="mt-1.5 inline-flex items-center gap-1 text-[13px] font-semibold text-ios-blue"
      >
        Ver guía paso a paso <ChevronRight className="h-4 w-4" />
      </Link>
    </div>
  );
}
