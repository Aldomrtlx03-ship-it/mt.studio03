/* Paso de imagen a grises (usa canvas) y cliente del motor en segundo plano. */

const traceEngine = createTraceEngine();

/** Distancia RGB al color de fondo, con la transparencia compuesta sobre blanco. */
function backgroundDistance(d, n, bg) {
  const out = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const k = i * 4, a = d[k + 3] / 255, w = 255 * (1 - a);
    const r = d[k] * a + w - bg[0], g = d[k + 1] * a + w - bg[1], b = d[k + 2] * a + w - bg[2];
    out[i] = Math.sqrt(r * r + g * g + b * b);
  }
  return out;
}

/**
 * ¿Hay partes de color (amarillo, celeste…) que un umbral de brillo dejaría fuera?
 * Sólo aplica con fondo liso. Devuelve { bg, span, suggest } o null.
 */
function analyzeColor(canvas) {
  const s = Math.min(1, 320 / Math.max(canvas.width, canvas.height));
  const w = Math.max(4, Math.round(canvas.width * s)), h = Math.max(4, Math.round(canvas.height * s)), n = w * h;
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  const x = c.getContext("2d", { willReadFrequently: true });
  x.fillStyle = "#fff"; x.fillRect(0, 0, w, h);
  x.drawImage(canvas, 0, 0, w, h);
  const d = x.getImageData(0, 0, w, h).data, border = [];
  for (let i = 0; i < w; i++) border.push(i, (h - 1) * w + i);
  for (let j = 1; j < h - 1; j++) border.push(j * w, j * w + w - 1);
  const bg = [0, 1, 2].map((k) => border.map((i) => d[i * 4 + k]).sort((a, b) => a - b)[border.length >> 1]);
  const dist = backgroundDistance(d, n, bg);
  if (border.filter((i) => dist[i] < 30).length < border.length * 0.85) return null;

  const luma = new Uint8Array(n);
  for (let i = 0; i < n; i++) luma[i] = Math.round(0.299 * d[i * 4] + 0.587 * d[i * 4 + 1] + 0.114 * d[i * 4 + 2]);
  const t = traceEngine.otsu(luma), bgLight = 0.299 * bg[0] + 0.587 * bg[1] + 0.114 * bg[2] >= t;
  // Sólo cuentan zonas planas: los píxeles de borde son mezclas con el fondo.
  const flat = [];
  let lost = 0;
  for (let j = 1; j < h - 1; j++) for (let i = 1; i < w - 1; i++) {
    const k = j * w + i;
    if (dist[k] < 45) continue;
    let ok = true;
    for (const o of [1, -1, w, -w]) for (let q = 0; q < 3; q++) if (Math.abs(d[k * 4 + q] - d[(k + o) * 4 + q]) > 14) ok = false;
    if (!ok) continue;
    flat.push(dist[k]);
    if (luma[k] >= t === bgLight) lost++;
  }
  if (flat.length < n * 0.0008) return { bg, span: 90, suggest: false };
  flat.sort((a, b) => a - b);
  const span = Math.max(60, flat[Math.floor(flat.length * 0.05)]);
  return { bg, span, suggest: lost > n * 0.0008 && lost > flat.length * 0.03 };
}

/** Prepara la imagen de análisis. Las imágenes pequeñas se amplían (máx. 3x) para afinar curvas. */
function prepareGray(image, maxSize, byColor) {
  const src = image.displayCanvas, big = Math.max(src.width, src.height), k = Math.min(3, maxSize / big);
  const w = Math.max(8, Math.round(src.width * k)), h = Math.max(8, Math.round(src.height * k)), n = w * h;
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  const x = c.getContext("2d", { willReadFrequently: true });
  if (!x) throw new Error("No se pudo extraer la escala de grises.");
  x.imageSmoothingEnabled = true; x.imageSmoothingQuality = "high";
  x.drawImage(src, 0, 0, w, h);
  const d = x.getImageData(0, 0, w, h).data, g = new Uint8Array(n);
  if (byColor && image.color) {
    const { bg, span } = image.color, dist = backgroundDistance(d, n, bg);
    // Cada borde se mide contra su propio color, para que quede a la mitad de la transición.
    const r = Math.ceil(1.5 * Math.max(1, k)) + 1, tmp = new Float32Array(n), max = new Float32Array(n);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let m = 0; for (let q = Math.max(0, i - r); q <= Math.min(w - 1, i + r); q++) if (dist[j * w + q] > m) m = dist[j * w + q]; tmp[j * w + i] = m; }
    for (let j = 0; j < h; j++) for (let q = Math.max(0, j - r); q <= Math.min(h - 1, j + r); q++) for (let i = 0; i < w; i++) if (tmp[q * w + i] > max[j * w + i]) max[j * w + i] = tmp[q * w + i];
    for (let i = 0; i < n; i++) g[i] = Math.round(255 * (1 - Math.min(1, dist[i] / Math.min(1.8 * span, Math.max(span, max[i])))));
  } else for (let i = 0; i < n; i++) {
    const a = d[i * 4 + 3] / 255, l = 0.299 * d[i * 4] + 0.587 * d[i * 4 + 1] + 0.114 * d[i * 4 + 2];
    g[i] = image.lightOnTransparent ? Math.round((1 - Math.min(1, a * (0.25 + (0.75 * l) / 255))) * 255) : Math.round(l * a + 255 * (1 - a));
  }
  return { width: w, height: h, data: g, up: Math.max(1, k), otsuThreshold: traceEngine.otsu(g) };
}

/**
 * Ejecuta el trazado en un Web Worker para no congelar la página. Si llegan varios
 * cambios seguidos sólo se calcula el último; los anteriores se resuelven con null.
 */
const traceClient = (() => {
  let worker = null, broken = typeof Worker === "undefined", busy = null, queued = null;
  const local = (job) => { try { job.resolve(traceEngine.trace(job.gray, job.settings)); } catch (e) { job.reject(e); } };
  const next = () => { busy = null; const q = queued; queued = null; if (q) start(q); };
  const fail = () => {
    broken = true;
    if (worker) worker.terminate();
    worker = null;
    const job = busy;
    if (job) local(job);
    next();
  };
  function start(job) {
    if (broken) { local(job); return; }
    try {
      if (!worker) {
        const code = `const engine=(${createTraceEngine.toString()})();onmessage=(e)=>{try{postMessage({ok:engine.trace(e.data.gray,e.data.settings)})}catch(x){postMessage({error:String(x&&x.message||x)})}};`;
        const url = URL.createObjectURL(new Blob([code], { type: "text/javascript" }));
        worker = new Worker(url);
        worker.onmessage = (e) => { const j = busy; if (e.data.ok) j.resolve(e.data.ok); else j.reject(new Error(e.data.error)); next(); };
        worker.onerror = (e) => { e.preventDefault(); fail(); };
      }
      busy = job;
      worker.postMessage({ gray: job.gray, settings: job.settings });
    } catch { busy = job; fail(); }
  }
  return {
    run: (gray, settings) => new Promise((resolve, reject) => {
      const job = { gray, settings, resolve, reject };
      if (busy) { if (queued) queued.resolve(null); queued = job; } else start(job);
    }),
  };
})();
