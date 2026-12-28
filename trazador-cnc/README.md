# TrazadorCNC

Convierte imágenes en vectores para CNC y láser (SVG y DXF). Todo se procesa en el navegador.

**Para publicar sólo hace falta `index.html`**: súbelo al proyecto de Vercel en lugar del anterior.
En un proyecto de Vercel conectado a este repositorio, pon `trazador-cnc` como *Root Directory*,
*Build Command* `npm run build` y *Output Directory* `.`.

- `src/engine.js`: motor de trazado, sin dependencias ni DOM (corre en un Web Worker).
- `src/imaging.js`: paso de imagen a grises, detección por color y cliente del worker.
- `src/app.js`: interfaz. Se recuperó del `index.html` ya compilado (incluye React y el lector TIFF),
  por eso las variables tienen nombres cortos.
- `index.html`: resultado de `npm run build`; no se edita a mano.

```bash
npm install
npm test        # precisión contra figuras de geometría conocida
npm run build   # regenera index.html
```
