# Cotizador

App para hacer cotizaciones rápidas y llevar tu catálogo de costos, pensada para usarse en iPhone.
**Tus datos (catálogo de costos, clientes, cotizaciones y ajustes) se guardan en una base de datos.**
El teléfono guarda además una copia para abrir rápido y seguir trabajando sin señal; los cambios se suben solos al volver la conexión.

> Opcional: si defines la variable de entorno `APP_PIN` en Vercel o Netlify, la app pedirá ese PIN antes de mostrar o guardar datos.

## Cómo usarla en tu iPhone (recomendado)

1. Abre el enlace de tu app.
2. Ábrelo en **Safari**.
3. Toca **Compartir** (el cuadrito con la flecha hacia arriba).
4. Elige **“Agregar a pantalla de inicio”** → **Agregar**.

Quedará instalada como una app en tu iPhone.

## Cómo se publica

Funciona en Vercel o en Netlify, siempre con una base de datos Postgres.

- **Vercel:** conecta una base Neon al proyecto (pestaña Storage). Al publicar, `scripts/migrate.mjs`
  crea o actualiza las tablas.
- **Netlify:** la base y las migraciones son automáticas.

Nunca edites ni borres una migración de `netlify/database/migrations` que ya se aplicó.

## Diseño de la cotización

- `src/lib/sheet.tsx` dibuja la lámina; `/api/lamina` la entrega como imagen.
- El diseño se guarda en la columna `design` de `quotes`; las fotos, aparte, en `quote_photos`.
- Sin conexión se muestra el detalle sencillo en lugar de la lámina.

## Desarrollo local (en computadora)

```bash
npm install
DATABASE_URL=... npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Validación del proyecto

```bash
npx next typegen
npx tsc --noEmit
npm run build   # necesita DATABASE_URL
```
