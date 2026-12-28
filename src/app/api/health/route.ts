export const dynamic = "force-dynamic";

// La app funciona en modo local (sin base de datos). Este endpoint se mantiene
// para la verificación de salud del entorno.
export async function GET() {
  return Response.json({ ok: true });
}

