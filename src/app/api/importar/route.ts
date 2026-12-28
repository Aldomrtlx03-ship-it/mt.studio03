// Lee los datos de la app anterior (en Netlify) para pasarlos a esta.
// Solo lee; quien los guarda es el teléfono, después de confirmar.
import { unauthorized } from "@/lib/pin";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const denied = unauthorized(req);
  if (denied) return denied;
  const fail = (error: string, status = 400) => Response.json({ error }, { status });

  const body = (await req.json().catch(() => null)) as { url?: unknown } | null;
  const host = /^(?:https:\/\/)?([a-z0-9-]+\.netlify\.app)(?:\/.*)?$/i.exec(
    typeof body?.url === "string" ? body.url.trim() : "",
  )?.[1];
  if (!host) return fail("Escribe el enlace de tu app, por ejemplo https://mi-app.netlify.app");

  try {
    const res = await fetch(`https://${host}/api/datos`, {
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(15_000),
    });
    if (res.status === 401) return fail("La app anterior pide PIN y no dejó leer los datos.", 502);
    if (!res.ok) return fail("La app anterior no respondió bien. Inténtalo más tarde.", 502);
    const { data } = (await res.json()) as { data?: unknown };
    if (!data) return fail("La app anterior no tiene datos guardados.", 404);
    return Response.json({ data });
  } catch {
    return fail("No se pudo leer la app anterior. Revisa el enlace.", 502);
  }
}
