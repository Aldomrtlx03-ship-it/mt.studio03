# Cotizador local para iPhone

Este paquete es una página estática y PWA. No necesita API ni PostgreSQL. Los datos se guardan en el `localStorage` del navegador de cada dispositivo y no se envían a un servidor.

## Carpeta de la página

Los archivos listos para publicar están en:

```text
public/cotizador-local/
```

Debe publicarse **el contenido de esa carpeta** (incluidas las carpetas `icons/`), no la aplicación completa de Next.js.

## Publicación sencilla con Netlify Drop

El archivo listo para subir es `public/cotizador-local-site.zip` (también puedes subir directamente la carpeta `public/cotizador-local`). El ZIP contiene `index.html` en la raíz, CSS, JavaScript, manifest, caché offline e íconos.

1. Descarga `cotizador-local-site.zip` a una computadora o teléfono.
2. Abre `https://app.netlify.com/drop` e inicia sesión o crea una cuenta gratuita para conservar el sitio y tener un enlace público.
3. Sube el archivo ZIP. Netlify te dará una dirección `https://...netlify.app`.
4. Abre esa dirección en **Safari** en el iPhone.
5. Toca **Compartir → Agregar a pantalla de inicio → Agregar**.
6. Abre el ícono Cotizador y empieza a capturar ahí. La primera carga necesita internet; luego la página tiene caché offline y guarda datos en ese navegador.

Netlify requiere que el usuario publique desde una cuenta propia. La vista previa privada del sandbox no se puede convertir en una página pública instalable y no debe usarse como URL de producción.

## Uso y límites

- Crear/editar productos, clientes, cotizaciones, descuento, impuesto, vigencia, notas y estatus.
- Compartir el texto de la cotización, abrir WhatsApp y usar imprimir/guardar PDF desde la hoja de impresión de iOS.
- Desde **Más opciones** se puede descargar/importar un respaldo `.json`.
- Los datos son locales al navegador y al dispositivo. No se sincronizan ni están incluidos en la página pública. Exporta respaldos periódicamente.
- Si se borran los datos del sitio en Safari, se reinicia el teléfono o se pierde el dispositivo, los datos locales podrían desaparecer. Conserva el respaldo fuera del teléfono.
- La página debe abrirse por `https://` para que iOS permita instalarla y para usar la caché offline. `file://` y la URL protegida del sandbox no sirven para instalar el ícono.
