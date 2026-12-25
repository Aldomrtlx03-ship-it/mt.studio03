# Cotizador

App para hacer cotizaciones rápidas y llevar tu catálogo de costos, pensada para usarse en iPhone.
**Tus datos (catálogo de costos, clientes, cotizaciones y ajustes) se guardan en una base de datos (Netlify Database).**
El teléfono guarda además una copia para abrir rápido y seguir trabajando sin señal; los cambios se suben solos al volver la conexión.

> Opcional: si defines la variable de entorno `APP_PIN` en Netlify, la app pedirá ese PIN antes de mostrar o guardar datos.

## Cómo usarla en tu iPhone (recomendado)

1. Abre el enlace de tu app en Netlify.
2. Ábrelo en **Safari**.
3. Toca **Compartir** (el cuadrito con la flecha hacia arriba).
4. Elige **“Agregar a pantalla de inicio”** → **Agregar**.

Quedará instalada como una app en tu iPhone.

## Cómo se publica

La app y su base de datos viven en Netlify. Al publicar, Netlify aplica solo las migraciones de
`netlify/database/migrations` (nunca edites ni borres una que ya se aplicó).

## Diseño de la cotización

- `src/lib/sheet.tsx` dibuja la lámina; `/api/lamina` la entrega como imagen.
- El diseño se guarda en la columna `design` de `quotes`; las fotos, aparte, en `quote_photos`.
- Sin conexión se muestra el detalle sencillo en lugar de la lámina.

## Desarrollo local (en computadora)

```bash
npm install
npx netlify dev
```

Abre [http://localhost:8888](http://localhost:8888).

## Validación del proyecto

```bash
npx next typegen
npx tsc --noEmit
npm run build   # necesita NETLIFY_DB_URL; Netlify la pone al publicar
```
