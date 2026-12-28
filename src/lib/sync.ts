"use client";

// Sincroniza los datos guardados en el navegador con Netlify Database.
// El navegador conserva una copia (para que la app abra rápido y funcione sin
// señal) y cada cambio se sube a la base de datos en segundo plano.
import { STORAGE_KEY, loadStore, type StoreData } from "@/lib/store";

const REV_KEY = "cotizador:rev";
const DIRTY_KEY = "cotizador:dirty";
const PIN_KEY = "cotizador:pin";

export type SyncStatus = "syncing" | "synced" | "pending" | "offline" | "error";

let status: SyncStatus = "syncing";
let lastSyncedAt: string | null = null;
const listeners = new Set<() => void>();

function setStatus(next: SyncStatus) {
  status = next;
  if (next === "synced") lastSyncedAt = new Date().toISOString();
  listeners.forEach((l) => l());
}

export function getSyncStatus() {
  return { status, lastSyncedAt };
}

export function subscribeSync(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

const getRev = () => Number(localStorage.getItem(REV_KEY) || 0) || 0;
const setRev = (rev: number) => localStorage.setItem(REV_KEY, String(rev));
const isDirty = () => localStorage.getItem(DIRTY_KEY) === "1";
const setDirty = (v: boolean) =>
  v ? localStorage.setItem(DIRTY_KEY, "1") : localStorage.removeItem(DIRTY_KEY);

/** Llama a la API con el PIN guardado; lo pide si hace falta. */
export async function apiFetch(
  path: string,
  method: "GET" | "PUT" | "POST",
  body?: unknown,
  askPin = true,
): Promise<Response> {
  const headers: Record<string, string> = { "content-type": "application/json" };
  const pin = localStorage.getItem(PIN_KEY);
  if (pin) headers["x-app-pin"] = pin;
  const res = await fetch(path, {
    method,
    headers,
    cache: "no-store",
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  if (res.status === 401 && askPin) {
    // Otra llamada pudo haber pedido el PIN mientras esta esperaba.
    if (localStorage.getItem(PIN_KEY) !== pin) return apiFetch(path, method, body, false);
    const entered = window.prompt("Escribe tu PIN para acceder a tus datos:");
    if (entered) {
      localStorage.setItem(PIN_KEY, entered.trim());
      return apiFetch(path, method, body, false);
    }
  }
  return res;
}

let pushing: Promise<void> | null = null;
let pushTimer: ReturnType<typeof setTimeout> | null = null;

async function doPush(force = false): Promise<void> {
  const data = loadStore();
  setStatus("syncing");
  let res: Response;
  try {
    res = await apiFetch("/api/datos", "PUT", { baseRevision: getRev(), data, force });
  } catch {
    setStatus("offline");
    return;
  }
  if (res.ok) {
    const { revision } = (await res.json()) as { revision: number };
    setRev(revision);
    // Si hubo otro cambio mientras subíamos, lo marca para el siguiente envío.
    if (!pushTimer) setDirty(false);
    setStatus(pushTimer ? "pending" : "synced");
    return;
  }
  if (res.status === 409) {
    const useServer = window.confirm(
      "Tus datos se modificaron desde otro dispositivo.\n\n" +
        "Aceptar: usar los datos guardados en la base de datos (se descarta el último cambio de este dispositivo).\n" +
        "Cancelar: guardar los datos de este dispositivo en la base de datos.",
    );
    if (useServer) {
      setDirty(false);
      await pull();
      window.location.reload();
    } else {
      await doPush(true);
    }
    return;
  }
  setStatus("error");
}

function push(force = false): Promise<void> {
  if (pushing) return pushing.then(() => push(force));
  pushing = doPush(force).finally(() => {
    pushing = null;
  });
  return pushing;
}

/** Programa el envío del último cambio a la base de datos. */
export function schedulePush() {
  setDirty(true);
  setStatus("pending");
  if (pushTimer) clearTimeout(pushTimer);
  pushTimer = setTimeout(() => {
    pushTimer = null;
    void push();
  }, 700);
}

/**
 * Descarga los datos de la base de datos. Si hay cambios locales sin subir,
 * primero los sube. Devuelve true si los datos locales cambiaron.
 */
export async function pull(): Promise<boolean> {
  if (isDirty()) {
    await push();
    if (isDirty()) return false;
  }
  setStatus("syncing");
  let res: Response;
  try {
    res = await apiFetch("/api/datos", "GET");
  } catch {
    setStatus("offline");
    return false;
  }
  if (!res.ok) {
    setStatus("error");
    return false;
  }
  const { revision, data } = (await res.json()) as {
    revision: number;
    data: Partial<StoreData> | null;
  };

  if (!data) {
    // Base de datos vacía: sube lo que ya existe en este dispositivo.
    localStorage.setItem(REV_KEY, "0");
    loadStore(); // crea los datos iniciales si no existían
    await doPush(true);
    return false;
  }

  if (revision === getRev() && localStorage.getItem(STORAGE_KEY)) {
    setStatus("synced");
    return false;
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  setRev(revision);
  setStatus("synced");
  return true;
}

/** Fuerza subir todo lo de este dispositivo a la base de datos. */
export function pushNow() {
  if (pushTimer) {
    clearTimeout(pushTimer);
    pushTimer = null;
  }
  setDirty(true);
  return push();
}
