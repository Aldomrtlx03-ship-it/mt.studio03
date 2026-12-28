"use client";

import { useEffect, useState } from "react";
import type { Quote, QuoteItem, Settings } from "@/db/schema";
import { getPhoto } from "@/lib/photos";
import { apiFetch } from "@/lib/sync";
import { formatDate } from "@/lib/utils";

export interface Sheet {
  blob: Blob;
  url: string;
  /** La cotización tiene foto, pero no se encontró */
  photoMissing: boolean;
}

// Evita volver a dibujar la misma lámina al entrar y salir de una cotización.
const cache = new Map<string, Sheet>();
const CACHE_SIZE = 8;

async function loadSheet(key: string, photoId: string | null): Promise<Sheet> {
  const hit = cache.get(key);
  if (hit) return hit;
  const photo = photoId ? await getPhoto(photoId) : null;
  const res = await apiFetch("/api/lamina", "POST", { ...JSON.parse(key), photo });
  if (!res.ok) throw new Error("No se pudo dibujar la lámina.");
  const blob = await res.blob();
  const sheet = {
    blob,
    url: URL.createObjectURL(blob),
    photoMissing: photoId !== null && photo === null,
  };
  // Una foto que falta puede estar por subirse desde otro dispositivo.
  if (!sheet.photoMissing) cache.set(key, sheet);
  if (cache.size > CACHE_SIZE) cache.delete(cache.keys().next().value!);
  return sheet;
}

/** Lámina de la cotización: undefined mientras carga, null si no se pudo. */
export function useSheet(
  quote: Quote,
  items: QuoteItem[],
  s: Settings,
): { sheet: Sheet | null | undefined; retry: () => void } {
  // Solo lo que se ve en la lámina, para no redibujarla al cambiar el estatus.
  const key = JSON.stringify({
    quote: {
      id: quote.id,
      clientName: quote.clientName,
      subtotal: quote.subtotal,
      discountType: quote.discountType,
      discountValue: quote.discountValue,
      discountAmount: quote.discountAmount,
      applyTax: quote.applyTax,
      taxRate: quote.taxRate,
      taxAmount: quote.taxAmount,
      total: quote.total,
      notes: quote.notes?.slice(0, 1000) ?? null,
    },
    items: items.map((it) => ({
      name: it.name,
      unit: it.unit,
      quantity: it.quantity,
      total: it.total,
    })),
    settings: {
      currency: s.currency,
      locale: s.locale,
      taxLabel: s.taxLabel,
      quotePrefix: s.quotePrefix,
    },
    design: quote.design ?? null,
    createdLabel: formatDate(quote.createdAt, s.locale),
    validLabel: quote.validUntil ? formatDate(quote.validUntil, s.locale) : "",
  });
  const photoId = quote.design?.photoId ?? null;
  const [state, setState] = useState<{ key: string; sheet: Sheet | null }>();

  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    loadSheet(key, photoId)
      .catch(() => null)
      .then((sheet) => {
        if (active) setState({ key, sheet });
      });
    return () => {
      active = false;
    };
  }, [key, photoId, attempt]);

  return {
    sheet: state?.key === key ? state.sheet : undefined,
    retry: () => {
      setState(undefined);
      setAttempt((n) => n + 1);
    },
  };
}

/** Convierte la lámina a JPEG para que el PDF pese poco y se genere rápido. */
export async function sheetToJpeg(sheet: Sheet): Promise<Uint8Array> {
  const img = new Image();
  img.src = sheet.url;
  await img.decode();
  const canvas = document.createElement("canvas");
  canvas.width = img.naturalWidth;
  canvas.height = img.naturalHeight;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("canvas");
  ctx.drawImage(img, 0, 0);
  const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/jpeg", 0.93));
  if (!blob) throw new Error("canvas");
  return new Uint8Array(await blob.arrayBuffer());
}
