// Si defines la variable de entorno APP_PIN en Netlify, la app pedirá ese PIN
// antes de leer o guardar datos. Si no está definida, el acceso es libre.
export function unauthorized(req: Request) {
  const pin = process.env.APP_PIN;
  if (!pin) return null;
  if (req.headers.get("x-app-pin") === pin) return null;
  return Response.json({ error: "PIN requerido" }, { status: 401 });
}
