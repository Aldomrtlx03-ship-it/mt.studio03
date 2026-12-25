"use client";

// Fotos de las láminas. Se guardan primero en el teléfono (IndexedDB, que tiene
// mucho más espacio que localStorage) y se suben a la base de datos en segundo
// plano. Una foto pendiente se reintenta hasta que llega.
import { apiFetch } from "@/lib/sync";

interface LocalPhoto {
  id: string;
  data: string;
  pending: boolean;
}

const STORE = "fotos";

function run<T>(
  mode: IDBTransactionMode,
  action: (store: IDBObjectStore) => IDBRequest<T>,
): Promise<T> {
  return new Promise((resolve, reject) => {
    const open = indexedDB.open("cotizador-fotos", 1);
    open.onupgradeneeded = () => open.result.createObjectStore(STORE, { keyPath: "id" });
    open.onerror = () => reject(open.error);
    open.onsuccess = () => {
      const idb = open.result;
      const tx = idb.transaction(STORE, mode);
      const req = action(tx.objectStore(STORE));
      tx.oncomplete = () => {
        idb.close();
        resolve(req.result);
      };
      tx.onerror = tx.onabort = () => {
        idb.close();
        reject(tx.error);
      };
    };
  });
}

const putLocal = (photo: LocalPhoto) => run("readwrite", (s) => s.put(photo));

async function upload(id: string, data: string) {
  const res = await apiFetch(`/api/fotos/${id}`, "PUT", { data }, false);
  if (!res.ok) throw new Error("No se pudo subir la foto. Revisa tu conexión.");
}

/** Guarda la foto y devuelve su id. */
export async function savePhoto(data: string): Promise<string> {
  const id = crypto.randomUUID();
  try {
    await putLocal({ id, data, pending: true });
  } catch {
    // Sin espacio en el teléfono: solo se da por guardada si llega a la base.
    await upload(id, data);
    return id;
  }
  void uploadPendingPhotos();
  return id;
}

let uploading: Promise<void> | null = null;
let again = false;

async function uploadAll() {
  const all = (await run("readonly", (s) => s.getAll())) as LocalPhoto[];
  for (const photo of all.filter((p) => p.pending)) {
    try {
      await upload(photo.id, photo.data);
      await putLocal({ ...photo, pending: false });
    } catch {
      // Sigue pendiente; no detiene a las demás.
    }
  }
}

/** Sube las fotos que falten. Si falla, se reintenta la próxima vez. */
export function uploadPendingPhotos(): Promise<void> {
  if (uploading) {
    again = true;
    return uploading;
  }
  uploading = uploadAll()
    .catch(() => {})
    .finally(() => {
      uploading = null;
      if (again) {
        again = false;
        void uploadPendingPhotos();
      }
    });
  return uploading;
}

/** Lee la foto del teléfono o, si no está, de la base de datos. */
export async function getPhoto(id: string): Promise<string | null> {
  const local = (await run("readonly", (s) => s.get(id)).catch(() => undefined)) as
    | LocalPhoto
    | undefined;
  if (local) return local.data;
  const res = await apiFetch(`/api/fotos/${id}`, "GET");
  if (res.status === 404) return null;
  if (!res.ok) throw new Error("No se pudo descargar la foto.");
  const { data } = (await res.json()) as { data: string };
  await putLocal({ id, data, pending: false }).catch(() => {});
  return data;
}
