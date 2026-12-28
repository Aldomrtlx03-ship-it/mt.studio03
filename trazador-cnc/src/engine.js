/*
 * Motor de trazado de TrazadorCNC.
 * Autocontenido y sin DOM: corre igual en un Web Worker, en la página o en Node.
 *
 * Imagen en grises -> puntos densos con precisión subpíxel -> esquinas ->
 * ajuste por mínimos cuadrados a rectas, curvas Bézier y círculos.
 *
 * Los parámetros en px se interpretan sobre una imagen de 1000 px de lado mayor
 * y se escalan a la resolución de análisis, para que cambiar la precisión no
 * cambie el resultado de los demás controles.
 */
function createTraceEngine() {
  "use strict";
  const hypot = (a, b) => Math.sqrt(a * a + b * b);
  const dist = (a, b) => hypot(a.x - b.x, a.y - b.y);
  const lerp = (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
  const unit = (x, y) => {
    const l = hypot(x, y);
    return l > 1e-9 ? { x: x / l, y: y / l } : { x: 0, y: 0 };
  };

  // ---------- Umbral ----------

  /** Otsu. Con pocos tonos hay muchos umbrales igual de buenos: se toma el centro de esa meseta. */
  function otsu(data) {
    const n = data.length;
    if (!n) return 128;
    const hist = new Float64Array(256);
    for (let i = 0; i < n; i++) hist[data[i]]++;
    let total = 0;
    for (let i = 0; i < 256; i++) total += i * hist[i];
    let w0 = 0, s0 = 0, best = -1, first = 128, last = 128;
    for (let t = 0; t < 255; t++) {
      w0 += hist[t];
      s0 += t * hist[t];
      const w1 = n - w0;
      if (!w0) continue;
      if (!w1) break;
      const d = s0 / w0 - (total - s0) / w1;
      const v = w0 * w1 * d * d;
      if (v > best * (1 + 1e-9)) { best = v; first = last = t; }
      else if (v >= best * (1 - 1e-9)) last = t;
    }
    // Punto medio entre los dos tonos dominantes, siempre que no se aleje de la zona válida.
    let c0 = 0, m0 = 0, c1 = 0, m1 = 0;
    for (let i = 0; i < 256; i++) {
      if (i <= last) { c0 += hist[i]; m0 += i * hist[i]; } else { c1 += hist[i]; m1 += i * hist[i]; }
    }
    const mid = c0 && c1 ? (m0 / c0 + m1 / c1) / 2 : (first + last) / 2;
    const center = (first + last + 1) / 2;
    const v = Math.max(first, Math.min(last + 1, mid));
    return Math.max(5, Math.min(250, Math.round(isFinite(v) ? v : center)));
  }

  // ---------- Filtros ----------

  function blur(src, w, h, sigma) {
    const n = w * h;
    const out = new Float32Array(n);
    if (sigma < 0.15) { for (let i = 0; i < n; i++) out[i] = src[i]; return out; }
    const r = Math.max(1, Math.ceil(sigma * 2.6));
    const k = new Float32Array(2 * r + 1);
    let sum = 0;
    for (let i = -r; i <= r; i++) sum += k[i + r] = Math.exp((-i * i) / (2 * sigma * sigma));
    for (let i = 0; i < k.length; i++) k[i] /= sum;
    const tmp = new Float32Array(n);
    const line = new Float32Array(Math.max(w, h) + 2 * r);
    for (let y = 0; y < h; y++) {
      const o = y * w;
      for (let x = -r; x < w + r; x++) line[x + r] = src[o + (x < 0 ? 0 : x >= w ? w - 1 : x)];
      for (let x = 0; x < w; x++) {
        let s = 0;
        for (let i = 0; i < k.length; i++) s += line[x + i] * k[i];
        tmp[o + x] = s;
      }
    }
    for (let i = -r; i <= r; i++) {
      const c = k[i + r];
      for (let y = 0; y < h; y++) {
        const yy = y + i < 0 ? 0 : y + i >= h ? h - 1 : y + i;
        const a = y * w, b = yy * w;
        for (let x = 0; x < w; x++) out[a + x] += tmp[b + x] * c;
      }
    }
    return out;
  }

  /** Distancia euclidiana exacta (Felzenszwalb) de cada píxel con mask=1 al fondo; fuera de la imagen es fondo. */
  function distanceMap(mask, w, h) {
    const INF = 1e12, W = w + 2, H = h + 2;
    const g = new Float64Array(W * H);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (mask[y * w + x]) g[(y + 1) * W + x + 1] = INF;
    const N = Math.max(W, H);
    const f = new Float64Array(N), v = new Int32Array(N), z = new Float64Array(N + 1);
    const pass = (off, step, n) => {
      for (let i = 0; i < n; i++) f[i] = g[off + i * step];
      let k = 0;
      v[0] = 0; z[0] = -INF; z[1] = INF;
      for (let q = 1; q < n; q++) {
        let s;
        for (;;) {
          const p = v[k];
          s = (f[q] + q * q - f[p] - p * p) / (2 * (q - p));
          if (s <= z[k] && k > 0) k--; else break;
        }
        if (s <= z[k]) { v[k] = q; z[k + 1] = INF; }
        else { k++; v[k] = q; z[k] = s; z[k + 1] = INF; }
      }
      k = 0;
      for (let q = 0; q < n; q++) {
        while (z[k + 1] < q) k++;
        const d = q - v[k];
        g[off + q * step] = d * d + f[v[k]];
      }
    };
    for (let x = 0; x < W; x++) pass(x, W, H);
    for (let y = 0; y < H; y++) pass(y * W, 1, W);
    const out = new Float32Array(w * h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) out[y * w + x] = Math.sqrt(g[(y + 1) * W + x + 1]);
    return out;
  }

  /** Cierra huecos de hasta ~2·r px sin engordar el resto del dibujo. */
  function closeGaps(mask, w, h, r) {
    const p = Math.ceil(r) + 2, W = w + 2 * p, H = h + 2 * p;
    const inv = new Uint8Array(W * H).fill(1);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (mask[y * w + x]) inv[(y + p) * W + x + p] = 0;
    // distanceMap considera fondo el exterior; el margen evita que eso afecte al dibujo.
    const d = distanceMap(inv, W, H);
    const grown = new Uint8Array(W * H);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const i = y * W + x;
      grown[i] = d[i] <= r && (inv[i] === 0 || (x > 0 && y > 0 && x < W - 1 && y < H - 1)) ? 1 : 0;
    }
    const e = distanceMap(grown, W, H);
    const out = new Uint8Array(w * h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = y * w + x;
      out[i] = mask[i] || e[(y + p) * W + x + p] > r ? 1 : 0;
    }
    return out;
  }

  /** Quita manchas menores a minArea y rellena huecos menores a minHole. */
  function despeckle(mask, w, h, minArea, minHole) {
    const n = w * h, seen = new Uint8Array(n), stack = new Int32Array(n);
    for (let i0 = 0; i0 < n; i0++) {
      if (seen[i0]) continue;
      const val = mask[i0], limit = val ? minArea : minHole;
      let top = 0, count = 0, border = false;
      stack[top++] = i0; seen[i0] = 1;
      const comp = [];
      while (top) {
        const i = stack[--top], x = i % w, y = (i - x) / w;
        if (++count <= limit) comp.push(i);
        if (!x || !y || x === w - 1 || y === h - 1) border = true;
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
          if (!dx && !dy) continue;
          if (!val && dx && dy) continue; // el fondo se conecta sólo por lados
          const xx = x + dx, yy = y + dy;
          if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue;
          const j = yy * w + xx;
          if (!seen[j] && mask[j] === val) { seen[j] = 1; stack[top++] = j; }
        }
      }
      if (count < limit && (val || !border)) for (const i of comp) mask[i] = val ? 0 : 1;
    }
  }

  // ---------- Contornos subpíxel ----------

  /** Marching squares sobre el campo con signo (positivo = tinta). Exteriores e interiores salen con giro opuesto. */
  function isoContours(field, w, h) {
    const W = w + 2, H = h + 2, f = new Float32Array(W * H).fill(-0.5);
    for (let y = 0; y < h; y++) f.set(field.subarray(y * w, y * w + w), (y + 1) * W + 1);
    const n = W * H, next = new Int32Array(2 * n).fill(-1);
    for (let y = 0; y < H - 1; y++) for (let x = 0; x < W - 1; x++) {
      const i = y * W + x, a = f[i], b = f[i + 1], c = f[i + W + 1], d = f[i + W];
      const code = (a > 0 ? 8 : 0) | (b > 0 ? 4 : 0) | (c > 0 ? 2 : 0) | (d > 0 ? 1 : 0);
      if (!code || code === 15) continue;
      const T = i, B = i + W, L = n + i, R = n + i + 1, mid = a + b + c + d > 0;
      switch (code) {
        case 1: next[L] = B; break;
        case 2: next[B] = R; break;
        case 3: next[L] = R; break;
        case 4: next[R] = T; break;
        case 5: if (mid) { next[L] = T; next[R] = B; } else { next[L] = B; next[R] = T; } break;
        case 6: next[B] = T; break;
        case 7: next[L] = T; break;
        case 8: next[T] = L; break;
        case 9: next[T] = B; break;
        case 10: if (mid) { next[T] = R; next[B] = L; } else { next[T] = L; next[B] = R; } break;
        case 11: next[T] = R; break;
        case 12: next[R] = L; break;
        case 13: next[R] = B; break;
        case 14: next[B] = L; break;
      }
    }
    const clamp = (v, m) => (v < 0 ? 0 : v > m ? m : v);
    const pos = (e) => {
      const vert = e >= n, i = vert ? e - n : e, x = i % W, y = (i - x) / W;
      const a = f[i], b = f[vert ? i + W : i + 1];
      const t = a !== b ? clamp(a / (a - b), 1) : 0.5;
      return { x: clamp(x - 0.5 + (vert ? 0 : t), w), y: clamp(y - 0.5 + (vert ? t : 0), h) };
    };
    const loops = [];
    for (let e0 = 0; e0 < 2 * n; e0++) {
      if (next[e0] < 0) continue;
      const pts = [];
      let e = e0;
      while (next[e] >= 0) { pts.push(pos(e)); const q = next[e]; next[e] = -1; e = q; }
      if (pts.length > 2) loops.push(pts);
    }
    return loops;
  }

  // ---------- Utilidades de polilíneas ----------

  function polyLength(p, closed) {
    let s = 0;
    for (let i = 1; i < p.length; i++) s += dist(p[i - 1], p[i]);
    return closed && p.length > 2 ? s + dist(p[p.length - 1], p[0]) : s;
  }
  function signedArea(p) {
    let s = 0;
    for (let i = 0, j = p.length - 1; i < p.length; j = i++) s += p[j].x * p[i].y - p[i].x * p[j].y;
    return s / 2;
  }
  function bounds(p) {
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (const q of p) {
      if (q.x < minX) minX = q.x; if (q.x > maxX) maxX = q.x;
      if (q.y < minY) minY = q.y; if (q.y > maxY) maxY = q.y;
    }
    return { minX, minY, maxX, maxY };
  }
  /** Puntos a distancia uniforme. Si closed, no se repite el inicial. */
  function resample(p, closed, step) {
    const total = polyLength(p, closed);
    const n = Math.max(closed ? 8 : 2, Math.round(total / step)), d = total / n;
    const src = closed ? p.concat([p[0]]) : p, out = [src[0]];
    let acc = 0, want = d;
    for (let i = 1; i < src.length; i++) {
      const l = dist(src[i - 1], src[i]);
      while (want <= acc + l && out.length < n) { out.push(lerp(src[i - 1], src[i], l ? (want - acc) / l : 0)); want += d; }
      acc += l;
    }
    if (!closed) out.push(src[src.length - 1]);
    return out;
  }
  /** Suavizado gaussiano a lo largo del trazo; en trazos abiertos los extremos no se mueven. */
  function smoothPoints(p, closed, sigma) {
    const n = p.length, r = Math.min(Math.ceil(sigma * 2.6), closed ? (n >> 1) - 1 : n - 1);
    if (sigma < 0.2 || r < 1) return p;
    const k = [];
    for (let i = 0; i <= r; i++) k.push(Math.exp((-i * i) / (2 * sigma * sigma)));
    const out = new Array(n);
    for (let i = 0; i < n; i++) {
      const m = closed ? r : Math.min(r, i, n - 1 - i);
      let x = p[i].x, y = p[i].y, s = 1;
      for (let j = 1; j <= m; j++) {
        const a = p[(i - j + n) % n], b = p[(i + j) % n];
        x += (a.x + b.x) * k[j]; y += (a.y + b.y) * k[j]; s += 2 * k[j];
      }
      out[i] = { x: x / s, y: y / s };
    }
    return out;
  }
  function distToSeg(p, a, b) {
    const dx = b.x - a.x, dy = b.y - a.y, l = dx * dx + dy * dy;
    let t = l ? ((p.x - a.x) * dx + (p.y - a.y) * dy) / l : 0;
    t = t < 0 ? 0 : t > 1 ? 1 : t;
    return hypot(p.x - a.x - t * dx, p.y - a.y - t * dy);
  }
  function simplifyRdp(p, tol) {
    const n = p.length, keep = new Uint8Array(n), st = [[0, n - 1]];
    keep[0] = keep[n - 1] = 1;
    while (st.length) {
      const [a, b] = st.pop();
      let m = tol, k = -1;
      for (let i = a + 1; i < b; i++) { const d = distToSeg(p[i], p[a], p[b]); if (d > m) { m = d; k = i; } }
      if (k > 0) { keep[k] = 1; st.push([a, k], [k, b]); }
    }
    return p.filter((_, i) => keep[i]);
  }

  // ---------- Ajuste geométrico ----------

  /** Recta por mínimos cuadrados: centro, dirección orientada y desvío máximo. */
  function fitLine(p, a, b) {
    const n = b - a + 1;
    let mx = 0, my = 0;
    for (let i = a; i <= b; i++) { mx += p[i].x; my += p[i].y; }
    mx /= n; my /= n;
    let xx = 0, xy = 0, yy = 0;
    for (let i = a; i <= b; i++) { const x = p[i].x - mx, y = p[i].y - my; xx += x * x; xy += x * y; yy += y * y; }
    const t = 0.5 * Math.atan2(2 * xy, xx - yy);
    let dx = Math.cos(t), dy = Math.sin(t);
    if (dx * (p[b].x - p[a].x) + dy * (p[b].y - p[a].y) < 0) { dx = -dx; dy = -dy; }
    let max = 0;
    for (let i = a; i <= b; i++) max = Math.max(max, Math.abs((p[i].x - mx) * dy - (p[i].y - my) * dx));
    return { x: mx, y: my, dx, dy, max };
  }

  function fitCircle(p) {
    const n = p.length;
    let mx = 0, my = 0;
    for (const q of p) { mx += q.x; my += q.y; }
    mx /= n; my /= n;
    let uu = 0, uv = 0, vv = 0, uz = 0, vz = 0, zz = 0;
    for (const q of p) {
      const u = q.x - mx, v = q.y - my, z = u * u + v * v;
      uu += u * u; uv += u * v; vv += v * v; uz += u * z; vz += v * z; zz += z;
    }
    const det = uu * vv - uv * uv;
    if (Math.abs(det) < 1e-9) return null;
    const a = (uz * vv - vz * uv) / det / 2, b = (vz * uu - uz * uv) / det / 2;
    const r = Math.sqrt(a * a + b * b + zz / n), cx = mx + a, cy = my + b;
    let max = 0, sq = 0;
    for (const q of p) { const e = Math.abs(hypot(q.x - cx, q.y - cy) - r); if (e > max) max = e; sq += e * e; }
    return { cx, cy, r, max, rms: Math.sqrt(sq / n) };
  }

  /**
   * Una esquina es un giro concentrado: se compara el ángulo entre las rectas de ambos
   * lados con lo que giraría una curva suave de esa misma curvatura.
   */
  function findCorners(p, closed, step, gap, scale, minDeg) {
    const n = p.length, score = new Float32Array(n), at = (i) => p[((i % n) + n) % n];
    const wrap = (a) => (a > Math.PI ? a - 2 * Math.PI : a < -Math.PI ? a + 2 * Math.PI : a);
    const dirOf = (a, b) => { const u = at(a), v = at(b); return Math.atan2(v.y - u.y, v.x - u.x); };
    for (const win of [9 * scale, 5 * scale]) {
      const g = Math.max(1, Math.round(gap / step)), m = Math.max(3, Math.round(win / step)), half = m >> 1;
      if (closed && n < 2 * (g + m) + 4) continue;
      const lim = (minDeg + (win < 6 * scale ? 8 : 0)) * (Math.PI / 180);
      for (let i = closed ? 0 : g + m; i < (closed ? n : n - g - m); i++) {
        const turn = wrap(dirOf(i + g, i + g + m) - dirOf(i - g - m, i - g));
        if (Math.abs(turn) < lim) continue;
        const inA = wrap(dirOf(i - g - half, i - g) - dirOf(i - g - m, i - g - m + half));
        const outA = wrap(dirOf(i + g + m - half, i + g + m) - dirOf(i + g, i + g + half));
        const curv = (inA + outA) / 2 / (m - half);
        const extra = Math.abs(turn) - Math.max(0, curv * Math.sign(turn)) * (2 * g + m);
        if (extra > lim) score[i] = Math.max(score[i], extra);
      }
    }
    const order = [], reach = Math.max(2, Math.round((gap + 3 * scale) / step));
    for (let i = 0; i < n; i++) if (score[i] > 0) order.push(i);
    order.sort((a, b) => score[b] - score[a]);
    const used = new Uint8Array(n), found = [];
    for (const i of order) {
      if (used[i]) continue;
      // Dentro de la meseta de puntuación, el vértice es el punto de mayor giro local.
      let best = i, bt = -1;
      const k = Math.max(2, Math.round((gap + scale) / step));
      for (let j = i - reach; j <= i + reach; j++) {
        if (!closed && (j < k || j >= n - k)) continue;
        if (score[((j % n) + n) % n] <= 0) continue;
        const t = Math.abs(wrap(dirOf(j, j + k) - dirOf(j - k, j)));
        if (t > bt) { bt = t; best = ((j % n) + n) % n; }
      }
      for (let j = i - reach; j <= i + reach; j++) if (closed || (j >= 0 && j < n)) used[((j % n) + n) % n] = 1;
      if (!found.some((q) => { const d = Math.abs(q - best); return Math.min(d, closed ? n - d : d) < reach; })) found.push(best);
    }
    return found.sort((a, b) => a - b);
  }

  /** Recupera el vértice que el desenfoque redondeó: cruce de las rectas de ambos lados. */
  function sharpen(p, closed, idx, before, after, step, gap, scale) {
    const n = p.length, g = Math.max(1, Math.round((gap + 0.6) / step)), m = Math.max(4, Math.round((9 * scale) / step));
    const side = (sgn, room) => {
      const len = Math.min(m, Math.floor(room * 0.6) - g);
      if (len < 3) return null;
      const q = [];
      for (let k = 0; k <= len; k++) q.push(p[(((idx + sgn * (g + k)) % n) + n) % n]);
      return fitLine(q, 0, q.length - 1);
    };
    const a = side(-1, before), b = side(1, after), c = p[idx];
    if (!a || !b) return c;
    const det = a.dx * b.dy - a.dy * b.dx;
    if (Math.abs(det) < 0.2) return c;
    const t = ((b.x - a.x) * b.dy - (b.y - a.y) * b.dx) / det;
    const q = { x: a.x + a.dx * t, y: a.y + a.dy * t };
    return dist(q, c) <= (gap + 1.2 * scale) * 1.8 ? q : c;
  }

  const bez = (a, b, c, d, t) => {
    const s = 1 - t, k0 = s * s * s, k1 = 3 * s * s * t, k2 = 3 * s * t * t, k3 = t * t * t;
    return { x: k0 * a.x + k1 * b.x + k2 * c.x + k3 * d.x, y: k0 * a.y + k1 * b.y + k2 * c.y + k3 * d.y };
  };

  /** Ajuste de Schneider: una cúbica con tangentes dadas y reparametrización. */
  function fitCubic(p, a, b, t0, t1) {
    const P0 = p[a], P3 = p[b], n = b - a, u = new Float64Array(n + 1);
    for (let i = 1; i <= n; i++) u[i] = u[i - 1] + dist(p[a + i - 1], p[a + i]);
    const total = u[n] || 1;
    for (let i = 1; i <= n; i++) u[i] /= total;
    const chord = dist(P0, P3);
    let best = null;
    for (let it = 0; it < 5; it++) {
      let c00 = 0, c01 = 0, c11 = 0, x0 = 0, x1 = 0;
      const dot = t0.x * t1.x + t0.y * t1.y;
      for (let i = 0; i <= n; i++) {
        const t = u[i], s = 1 - t, b1 = 3 * s * s * t, b2 = 3 * s * t * t, b0 = s * s * s + b1, b3 = t * t * t + b2;
        const rx = p[a + i].x - P0.x * b0 - P3.x * b3, ry = p[a + i].y - P0.y * b0 - P3.y * b3;
        c00 += b1 * b1; c01 += b1 * b2 * dot; c11 += b2 * b2;
        x0 += b1 * (t0.x * rx + t0.y * ry); x1 += b2 * (t1.x * rx + t1.y * ry);
      }
      const det = c00 * c11 - c01 * c01;
      let l = det > 1e-12 ? (x0 * c11 - x1 * c01) / det : 0, r = det > 1e-12 ? (x1 * c00 - x0 * c01) / det : 0;
      const min = chord * 0.02, max = total * 1.2;
      if (!(l > min && r > min && l < max && r < max)) l = r = total / 3;
      const C1 = { x: P0.x + t0.x * l, y: P0.y + t0.y * l }, C2 = { x: P3.x + t1.x * r, y: P3.y + t1.y * r };
      let err = 0, at = (a + b) >> 1;
      for (let i = 1; i < n; i++) {
        const q = bez(P0, C1, C2, P3, u[i]), d = dist(q, p[a + i]);
        if (d > err) { err = d; at = a + i; }
      }
      if (!best || err < best.err) best = { cp1: C1, cp2: C2, err, at };
      else break;
      for (let i = 1; i < n; i++) {
        const t = u[i], s = 1 - t, q = bez(P0, C1, C2, P3, t);
        const d1x = 3 * (s * s * (C1.x - P0.x) + 2 * s * t * (C2.x - C1.x) + t * t * (P3.x - C2.x));
        const d1y = 3 * (s * s * (C1.y - P0.y) + 2 * s * t * (C2.y - C1.y) + t * t * (P3.y - C2.y));
        const d2x = 6 * (s * (C2.x - 2 * C1.x + P0.x) + t * (P3.x - 2 * C2.x + C1.x));
        const d2y = 6 * (s * (C2.y - 2 * C1.y + P0.y) + t * (P3.y - 2 * C2.y + C1.y));
        const ex = q.x - p[a + i].x, ey = q.y - p[a + i].y, den = d1x * d1x + d1y * d1y + ex * d2x + ey * d2y;
        if (Math.abs(den) > 1e-9) u[i] = Math.max(0, Math.min(1, t - (ex * d1x + ey * d1y) / den));
      }
    }
    return best;
  }

  const tangentAt = (p, i, k, lo, hi) => { const a = p[Math.max(lo, i - k)], b = p[Math.min(hi, i + k)]; return unit(b.x - a.x, b.y - a.y); };

  function fitCurve(p, a, b, t0, t1, tol, k, out, depth) {
    const n = b - a;
    if (n < 1) return;
    let dev = 0;
    for (let i = a + 1; i < b; i++) dev = Math.max(dev, distToSeg(p[i], p[a], p[b]));
    const dir = unit(p[b].x - p[a].x, p[b].y - p[a].y);
    const aligned = dir.x * t0.x + dir.y * t0.y > 0.985 && -(dir.x * t1.x + dir.y * t1.y) > 0.985;
    if (n < 3 || (dev < tol * 0.5 && aligned) || depth > 24) { out.push({ type: "line", p1: p[b] }); return; }
    const f = fitCubic(p, a, b, t0, t1);
    if (f.err <= tol || n < 6) { out.push({ type: "cubic", cp1: f.cp1, cp2: f.cp2, p1: p[b] }); return; }
    const m = Math.max(a + 2, Math.min(b - 2, f.at)), t = tangentAt(p, m, k, a, b);
    fitCurve(p, a, m, t0, { x: -t.x, y: -t.y }, tol, k, out, depth + 1);
    fitCurve(p, m, b, t, t1, tol, k, out, depth + 1);
  }

  /** Tramos rectos largos dentro de una sección suave (lados de un ojal, de una placa redondeada…). */
  function straightRuns(p, a, b, step, scale, tol) {
    const min = Math.round((26 * scale) / step), runs = [];
    if (b - a < min) return runs;
    const lim = Math.min(0.24 * scale, tol * 0.6);
    let i = a;
    while (i + min <= b) {
      if (fitLine(p, i, i + min).max > lim) { i += Math.max(1, min >> 3); continue; }
      let lo = i + min, hi = b;
      if (fitLine(p, i, hi).max > lim) {
        let grow = min;
        while (lo + grow < b && fitLine(p, i, lo + grow).max <= lim) { lo += grow; grow *= 2; }
        hi = Math.min(b, lo + grow);
        while (hi - lo > 1) { const m = (lo + hi) >> 1; if (fitLine(p, i, m).max <= lim) lo = m; else hi = m; }
      } else lo = b;
      let s = i;
      while (s > a && s > i - min && fitLine(p, s - 1, lo).max <= lim) s--;
      // Una curva amplia también parece recta por tramos: el residuo sistemático la delata.
      const L = fitLine(p, s, lo), side = (q) => (q.x - L.x) * L.dy - (q.y - L.y) * L.dx;
      let mid = 0, ends = 0, nm = 0, ne = 0;
      for (let q = s; q <= lo; q++) {
        const t = (q - s) / (lo - s);
        if (t > 0.35 && t < 0.65) { mid += side(p[q]); nm++; } else if (t < 0.12 || t > 0.88) { ends += side(p[q]); ne++; }
      }
      const sag = Math.abs(mid / nm - ends / ne), touches = s === a && lo === b;
      if (touches || sag < lim * 0.62 || dist(p[s], p[lo]) > 160 * scale) {
        const prev = runs.length ? runs[runs.length - 1].b : a;
        const trim = Math.round((1.2 * scale) / step);
        const A = s === a ? a : Math.max(prev, s + trim), B = lo === b ? b : lo - trim;
        if (B - A > min * 0.6) runs.push({ a: A, b: B });
      }
      i = lo + 1;
    }
    return runs;
  }

  function fitSection(p, step, scale, tol, out) {
    const b = p.length - 1, k = Math.max(2, Math.round((3 * scale) / step));
    if (b < 1) return;
    let dev = 0;
    for (let i = 1; i < b; i++) dev = Math.max(dev, distToSeg(p[i], p[0], p[b]));
    if (dev <= Math.min(tol, 0.45 * scale)) { out.push({ type: "line", p1: p[b] }); return; }
    const runs = straightRuns(p, 0, b, step, scale, tol);
    // Los extremos de cada tramo recto se proyectan sobre su recta ajustada.
    const q = p.slice();
    for (const r of runs) {
      const L = fitLine(p, r.a, r.b);
      r.t = { x: L.dx, y: L.dy };
      for (const i of [r.a, r.b]) {
        if (i === 0 || i === b) continue;
        const s = (p[i].x - L.x) * L.dx + (p[i].y - L.y) * L.dy;
        q[i] = { x: L.x + s * L.dx, y: L.y + s * L.dy };
      }
      const e = unit(q[r.b].x - q[r.a].x, q[r.b].y - q[r.a].y);
      r.t = e;
    }
    let pos = 0, tan = unit(q[Math.min(k, b)].x - q[0].x, q[Math.min(k, b)].y - q[0].y);
    for (const r of runs) {
      if (r.a > pos) fitCurve(q, pos, r.a, tan, { x: -r.t.x, y: -r.t.y }, tol, k, out, 0);
      out.push({ type: "line", p1: q[r.b] });
      pos = r.b; tan = r.t;
    }
    if (pos < b) {
      const e = Math.max(pos, b - k);
      fitCurve(q, pos, b, tan, unit(q[e].x - q[b].x, q[e].y - q[b].y), tol, k, out, 0);
    }
  }

  const K = 0.5522847498;
  function circlePath(c, ccw) {
    const { cx, cy, r } = c, s = ccw ? 1 : -1, segs = [];
    const P = (a) => ({ x: cx + r * Math.cos(a), y: cy + s * r * Math.sin(a) });
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2, e = a + Math.PI / 2, A = P(a), B = P(e);
      segs.push({
        type: "cubic",
        cp1: { x: A.x - K * r * Math.sin(a), y: A.y + s * K * r * Math.cos(a) },
        cp2: { x: B.x + K * r * Math.sin(e), y: B.y - s * K * r * Math.cos(e) },
        p1: B,
      });
    }
    return { start: P(0), segs };
  }

  /** Convierte puntos densos en un trazo de rectas y curvas. opt.gap = radio que redondeó el desenfoque. */
  function fitPath(raw, closed, set, scale, opt) {
    const step = 0.5 * Math.max(1, scale * 0.8);
    let p = resample(raw, closed, step);
    const tol = (0.12 + 0.36 * set.simplify) * scale;
    const sm = set.smoothing / 100;
    if (opt.presmooth) p = smoothPoints(p, closed, opt.presmooth / step);
    if (closed && p.length >= 12) {
      const c = fitCircle(p), lim = Math.max(0.35, Math.min(tol, 0.7 * scale));
      if (c && c.r > 1.5 && c.max < Math.min(lim, c.r * 0.09) && c.rms < lim * 0.5) {
        const o = circlePath(c, signedArea(p) > 0);
        return { start: o.start, segs: o.segs, circle: { cx: c.cx, cy: c.cy, r: c.r } };
      }
    }
    const n = p.length;
    const corners = findCorners(p, closed, step, opt.gap, scale, 26 + sm * 26);
    const vertex = new Map();
    corners.forEach((c, k) => {
      const m = corners.length;
      const prev = closed ? (m > 1 ? (c - corners[(k - 1 + m) % m] + n) % n : n) : c - (k ? corners[k - 1] : 0);
      const nxt = closed ? (m > 1 ? (corners[(k + 1) % m] - c + n) % n : n) : (k < m - 1 ? corners[k + 1] : n - 1) - c;
      vertex.set(c, sharpen(p, closed, c, prev, nxt, step, opt.gap, scale));
    });
    const sigma = (sm * 2.6 * scale) / step, segs = [];
    const drop = Math.round((opt.gap + 0.4) / step);
    let start;
    if (closed && !corners.length) {
      // Sin esquinas: se arranca a mitad del tramo más recto para que el cierre no se note.
      p = smoothPoints(p, true, sigma);
      const w = Math.min(Math.round((12 * scale) / step), n >> 2);
      let best = Infinity, i0 = 0;
      for (let i = 0; i < n; i += 2) {
        const a = p[(i - w + n) % n], b = p[(i + w) % n], d = distToSeg(p[i], a, b);
        if (d < best) { best = d; i0 = i; }
      }
      const ring = p.slice(i0).concat(p.slice(0, i0 + 1));
      const t = unit(p[(i0 + 4) % n].x - p[(i0 - 4 + n) % n].x, p[(i0 + 4) % n].y - p[(i0 - 4 + n) % n].y);
      return { start: fitRing(ring, t, step, scale, tol, segs), segs };
    }
    const marks = closed ? corners.concat([corners[0] + n]) : [0, ...corners, n - 1];
    const P = (i) => p[i % n], V = (i) => vertex.get(i % n) || P(i);
    start = V(marks[0]);
    for (let k = 1; k < marks.length; k++) {
      const a = marks[k - 1], b = marks[k], isA = vertex.has(a % n), isB = vertex.has(b % n);
      let da = isA ? drop : 0, db = isB ? drop : 0;
      if (b - a < da + db + 4) da = db = Math.max(0, Math.min(da, (b - a - 1) >> 2));
      let sec = [V(a)];
      for (let i = a + 1 + da; i < b - db; i++) sec.push(P(i));
      sec.push(V(b));
      sec = resample(sec, false, step);
      fitSection(smoothPoints(sec, false, sigma), step, scale, tol, segs);
    }
    return { start, segs };
  }

  /** Contorno cerrado sin esquinas. Devuelve su punto de inicio. */
  function fitRing(p, t, step, scale, tol, out) {
    const b = p.length - 1, runs = straightRuns(p, 0, b, step, scale, tol);
    if (runs.length) {
      // El anillo contiene rectas: empezar en el inicio de una de ellas evita partirla.
      const r = runs.reduce((m, x) => (x.b - x.a > m.b - m.a ? x : m)), i0 = r.a;
      if (i0 > 0) {
        const q = p.slice(i0, b).concat(p.slice(0, i0 + 1));
        const L = fitLine(p, r.a, r.b), s = (q[0].x - L.x) * L.dx + (q[0].y - L.y) * L.dy;
        q[0] = q[q.length - 1] = { x: L.x + s * L.dx, y: L.y + s * L.dy };
        fitRingFrom(q, { x: L.dx, y: L.dy }, step, scale, tol, out);
        return q[0];
      }
    }
    fitRingFrom(p, t, step, scale, tol, out);
    return p[0];
  }
  /** Devuelve en out los tramos del anillo; empieza y termina con la misma tangente. */
  function fitRingFrom(p, t, step, scale, tol, out) {
    const b = p.length - 1, k = Math.max(2, Math.round((3 * scale) / step));
    const runs = straightRuns(p, 0, b, step, scale, tol), q = p.slice();
    let pos = 0, tan = t;
    for (const r of runs) {
      const L = fitLine(p, r.a, r.b);
      for (const i of [r.a, r.b]) if (i && i !== b) {
        const s = (p[i].x - L.x) * L.dx + (p[i].y - L.y) * L.dy;
        q[i] = { x: L.x + s * L.dx, y: L.y + s * L.dy };
      }
      const e = unit(q[r.b].x - q[r.a].x, q[r.b].y - q[r.a].y);
      if (r.a > pos) fitCurve(q, pos, r.a, tan, { x: -e.x, y: -e.y }, tol, k, out, 0);
      out.push({ type: "line", p1: q[r.b] });
      pos = r.b; tan = e;
    }
    if (pos < b) fitCurve(q, pos, b, tan, { x: -t.x, y: -t.y }, tol, k, out, 0);
  }

  /** Aplana rectas y cúbicas con flecha máxima eps. sx/sy escalan la salida. */
  function flatten(start, segs, closed, eps) {
    const out = [{ x: start.x, y: start.y }];
    let a = start;
    for (const s of segs) {
      if (s.type === "cubic") {
        const d = Math.max(hypot(a.x - 2 * s.cp1.x + s.cp2.x, a.y - 2 * s.cp1.y + s.cp2.y), hypot(s.cp1.x - 2 * s.cp2.x + s.p1.x, s.cp1.y - 2 * s.cp2.y + s.p1.y));
        const n = Math.max(1, Math.min(200, Math.ceil(Math.sqrt((0.75 * d) / eps))));
        for (let i = 1; i < n; i++) out.push(bez(a, s.cp1, s.cp2, s.p1, i / n));
      }
      out.push({ x: s.p1.x, y: s.p1.y });
      a = s.p1;
    }
    if (closed && out.length > 2 && dist(out[0], out[out.length - 1]) < 1e-3) out.pop();
    return out;
  }

  function buildPath(fit, closed, kind, set, scale) {
    const flat = flatten(fit.start, fit.segs, closed, 0.05 * scale);
    let points;
    const tol = Math.max(0.05, set.simplify * 0.5) * scale;
    if (closed && flat.length > 4) {
      let far = 0, m = -1;
      flat.forEach((q, i) => { const d = dist(q, flat[0]); if (d > m) { m = d; far = i; } });
      points = simplifyRdp(flat.slice(0, far + 1), tol).slice(0, -1).concat(simplifyRdp(flat.slice(far).concat([flat[0]]), tol).slice(0, -1));
      if (points.length < 3) points = flat;
    } else points = simplifyRdp(flat, tol);
    return {
      id: 0, points, flat, start: fit.start, segs: fit.segs, circle: fit.circle || null, closed, kind,
      lengthPx: polyLength(flat, closed), areaPx: closed ? Math.abs(signedArea(flat)) : 0, bbox: bounds(flat),
    };
  }

  // ---------- Modo contorno ----------

  function traceOutline(img, set, scale) {
    const up = img.up || 1; // ampliación previa: sus escalones se suavizan antes de ajustar
    const { width: w, height: h, data } = img, nr = set.noiseReduction / 100;
    const sigma = (0.3 + nr * 1.7) * scale;
    const g = blur(data, w, h, sigma), n = w * h, field = new Float32Array(n), thr = set.threshold;
    let mask = new Uint8Array(n);
    for (let i = 0; i < n; i++) {
      const v = (set.invert ? g[i] - thr : thr - g[i]) / 255;
      field[i] = v; mask[i] = v > 0 ? 1 : 0;
    }
    if (set.gapClose > 0) mask = closeGaps(mask, w, h, set.gapClose * scale);
    despeckle(mask, w, h, Math.round((3 + nr * nr * 180) * scale * scale), Math.round((3 + nr * nr * 110) * scale * scale));
    // Donde la limpieza cambió la decisión del umbral, el campo toma el signo de la máscara.
    for (let i = 0; i < n; i++) {
      if (mask[i]) { if (field[i] <= 0) field[i] = 0.1; } else if (field[i] >= 0) field[i] = -0.1;
    }
    const min = Math.max(3, set.minPathLength * scale), out = [];
    for (const loop of isoContours(field, w, h)) {
      const area = signedArea(loop);
      if (Math.abs(area) < 1.5 || polyLength(loop, true) < min) continue;
      const fit = fitPath(loop, true, set, scale, { gap: Math.max(0.8, sigma * 1.5) + (up > 1.2 ? 0.4 * up : 0), presmooth: up > 1.2 ? 0.55 * up : 0 });
      const path = buildPath(fit, true, area >= 0 ? "outer" : "inner", set, scale);
      if (path.flat.length >= 3 && path.areaPx >= 1) out.push(path);
    }
    return out;
  }

  // ---------- Esqueleto ----------

  /**
   * Adelgazamiento a 1 px por capas: en cada vuelta se pela un lado (N, S, E, O) y sólo se
   * quitan píxeles que no rompen la conexión ni son puntas, revalidando uno a uno.
   * (Zhang-Suen borra enteras las diagonales de 2 px.) La máscara trae un margen vacío de 1 px.
   */
  function thin(m, W, H) {
    const n = W * H, inList = new Uint8Array(n), ring = [-W, -W + 1, 1, W + 1, W, W - 1, -1, -W - 1];
    let list = [];
    for (let i = 0; i < n; i++) if (m[i] && !(m[i - W] && m[i + 1] && m[i + W] && m[i - 1])) { inList[i] = 1; list.push(i); }
    const removable = (i) => {
      const a = m[i - W], b = m[i - W + 1], c = m[i + 1], d = m[i + W + 1], e = m[i + W], f = m[i + W - 1], g = m[i - 1], h = m[i - W - 1];
      if (a + b + c + d + e + f + g + h < 2) return false;
      return (!a && (b || c) ? 1 : 0) + (!c && (d || e) ? 1 : 0) + (!e && (f || g) ? 1 : 0) + (!g && (h || a) ? 1 : 0) === 1;
    };
    for (let changed = true; changed;) {
      changed = false;
      for (const side of [-W, W, 1, -1]) {
        const del = list.filter((i) => m[i] && !m[i + side] && removable(i));
        for (const i of del) {
          if (!removable(i)) continue;
          changed = true;
          m[i] = 0; inList[i] = 0;
          for (let k = 0; k < 8; k += 2) { const j = i + ring[k]; if (m[j] && !inList[j]) { inList[j] = 1; list.push(j); } }
        }
      }
      list = list.filter((i) => m[i]);
    }
  }

  /** Convierte el esqueleto en un grafo: nodos (extremos y cruces agrupados) y aristas de píxeles. */
  function skeletonGraph(m, W, H) {
    const n = W * H, nb = [-W, 1, W, -1, -W + 1, W + 1, W - 1, -W - 1];
    const deg = new Uint8Array(n), node = new Int32Array(n).fill(-1), nodes = [], edges = [];
    for (let i = W; i < n - W; i++) if (m[i]) for (const d of nb) if (m[i + d]) deg[i]++;
    for (let i = 0; i < n; i++) {
      if (!m[i] || deg[i] === 2 || node[i] >= 0) continue;
      const id = nodes.length, px = [i];
      node[i] = id;
      if (deg[i] >= 3) for (let k = 0; k < px.length; k++) for (const d of nb) {
        const j = px[k] + d;
        if (m[j] && deg[j] >= 3 && node[j] < 0) { node[j] = id; px.push(j); }
      }
      let x = 0, y = 0;
      for (const q of px) { x += q % W; y += (q / W) | 0; }
      nodes.push({ px, x: x / px.length - 0.5, y: y / px.length - 0.5, i: px[0] });
    }
    const used = new Uint8Array(n), direct = new Set();
    const pt = (i) => ({ x: (i % W) - 0.5, y: ((i / W) | 0) - 0.5 });
    nodes.forEach((nd, a) => {
      for (const s of nd.px) for (const d of nb) {
        const j = s + d;
        if (!m[j] || node[j] === a) continue;
        if (node[j] >= 0) {
          const key = Math.min(a, node[j]) + ":" + Math.max(a, node[j]);
          if (!direct.has(key)) { direct.add(key); edges.push({ a, b: node[j], pts: [], len: 0 }); }
          continue;
        }
        if (used[j]) continue;
        const pts = [];
        let prev = s, cur = j, end = -1;
        for (;;) {
          used[cur] = 1; pts.push(pt(cur));
          let nx = -1;
          for (const e of nb) {
            const q = cur + e;
            if (q === prev || !m[q]) continue;
            if (node[q] >= 0) { if (node[q] === a && pts.length < 3) continue; end = node[q]; nx = -1; break; }
            if (!used[q]) nx = q;
          }
          if (end >= 0 || nx < 0) break;
          prev = cur; cur = nx;
        }
        if (end >= 0) edges.push({ a, b: end, pts, len: pts.length });
        else if (pts.length) { nodes.push({ px: [], x: pts[pts.length - 1].x, y: pts[pts.length - 1].y, i: cur }); edges.push({ a, b: nodes.length - 1, pts, len: pts.length }); }
      }
    });
    const loops = [];
    for (let i = 0; i < n; i++) {
      if (!m[i] || deg[i] !== 2 || used[i]) continue;
      const pts = [];
      let cur = i;
      while (cur >= 0) {
        used[cur] = 1; pts.push(pt(cur));
        let nx = -1;
        for (const e of nb) if (m[cur + e] && !used[cur + e] && deg[cur + e] === 2) { nx = cur + e; break; }
        cur = nx;
      }
      if (pts.length > 3) loops.push(pts);
    }
    return { nodes, edges, loops };
  }

  /** Une aristas en trazos largos: poda rebabas, funde cruces y sigue recto en cada intersección. */
  function graphPaths(graph, radiusAt, spur, scale) {
    const { nodes, loops } = graph;
    let edges = graph.edges;
    const parent = nodes.map((_, i) => i);
    const find = (i) => { while (parent[i] !== i) i = parent[i] = parent[parent[i]]; return i; };
    const rad = nodes.map((q) => radiusAt(q));
    const degrees = () => { const d = new Map(); for (const e of edges) for (const v of [find(e.a), find(e.b)]) d.set(v, (d.get(v) || 0) + 1); return d; };

    if (spur > 0) for (let round = 0; round < 3; round++) {
      const d = degrees(), cand = [];
      for (const e of edges) {
        const a = find(e.a), b = find(e.b), da = d.get(a), db = d.get(b);
        if ((da === 1) === (db === 1)) continue;
        const j = da === 1 ? b : a;
        if (d.get(j) >= 3 && e.len <= Math.max(spur, rad[j] * 1.15)) cand.push([e, j]);
      }
      cand.sort((x, y) => x[0].len - y[0].len);
      const dead = new Set();
      for (const [e, j] of cand) if (d.get(j) >= 3) { dead.add(e); d.set(j, d.get(j) - 1); }
      if (!dead.size) break;
      edges = edges.filter((e) => !dead.has(e));
    }
    // Dos cruces unidos por un puente más corto que el grosor son en realidad un solo cruce.
    const d = degrees();
    edges = edges.filter((e) => {
      const a = find(e.a), b = find(e.b);
      if (e.len > 1 && (a === b || (d.get(a) || 0) < 3 || (d.get(b) || 0) < 3)) return true;
      if (e.len > Math.max(1, 1.5 * Math.min(rad[a], rad[b]))) return true;
      if (a !== b && ((d.get(a) || 0) >= 3 && (d.get(b) || 0) >= 3)) {
        nodes[b].x = (nodes[a].x + nodes[b].x) / 2; nodes[b].y = (nodes[a].y + nodes[b].y) / 2;
        rad[b] = Math.max(rad[a], rad[b]); parent[a] = b;
        return false;
      }
      return a !== b;
    });

    const inc = new Map();
    edges.forEach((e, i) => { for (const end of [0, 1]) { const v = find(end ? e.b : e.a); if (!inc.has(v)) inc.set(v, []); inc.get(v).push([i, end]); } });
    const link = new Map(), key = (i, end) => i * 2 + end;
    const heading = (i, end, v) => {
      const e = edges[i], L = e.pts.length;
      if (!L) { const o = nodes[find(end ? e.a : e.b)]; return unit(o.x - nodes[v].x, o.y - nodes[v].y); }
      const at = (k) => e.pts[end ? L - 1 - k : k], s = Math.min(L - 1, Math.round(rad[v] * 1.2)), t = Math.min(L - 1, s + Math.round(9 * scale));
      if (t - s < 3) return unit(at(L - 1).x - nodes[v].x, at(L - 1).y - nodes[v].y);
      return unit(at(t).x - at(s).x, at(t).y - at(s).y);
    };
    for (const [v, list] of inc) {
      if (list.length < 2) continue;
      const dir = list.map(([i, end]) => heading(i, end, v)), pairs = [];
      for (let a = 0; a < list.length; a++) for (let b = a + 1; b < list.length; b++) pairs.push([dir[a].x * dir[b].x + dir[a].y * dir[b].y, a, b]);
      pairs.sort((x, y) => x[0] - y[0]);
      const taken = new Set();
      for (const [c, a, b] of pairs) {
        if (taken.has(a) || taken.has(b) || (list.length > 2 && c > -0.6)) continue;
        taken.add(a); taken.add(b);
        link.set(key(...list[a]), list[b]); link.set(key(...list[b]), list[a]);
      }
    }
    const paths = loops.map((pts) => ({ pts, closed: true, ends: [-1, -1] })), done = new Uint8Array(edges.length);
    const walk = (i, from) => {
      const pts = [], i0 = i, f0 = from, vs = find(from ? edges[i].b : edges[i].a);
      const first = link.has(key(i, from));
      if (!first) pts.push({ x: nodes[vs].x, y: nodes[vs].y });
      let ve = vs, closed = false;
      for (;;) {
        done[i] = 1;
        const e = edges[i], q = from ? e.pts.slice().reverse() : e.pts, to = from ? 0 : 1;
        const va = find(from ? e.b : e.a), vb = find(from ? e.a : e.b), nxt = link.get(key(i, to));
        // El adelgazamiento deforma el eje cerca de un cruce: ahí se pasa en línea recta.
        const ca = link.has(key(i, from)) && (inc.get(va) || []).length > 2 ? rad[va] * 1.1 : 0;
        const cb = nxt && (inc.get(vb) || []).length > 2 ? rad[vb] * 1.1 : 0;
        const keep = q.filter((c) => (!ca || dist(c, nodes[va]) > ca) && (!cb || dist(c, nodes[vb]) > cb));
        for (const c of keep.length || (!ca && !cb) ? keep : q.slice(q.length >> 1, (q.length >> 1) + 1)) pts.push(c);
        ve = vb;
        if (!nxt) { pts.push({ x: nodes[vb].x, y: nodes[vb].y }); break; }
        if (nxt[0] === i0 && nxt[1] === f0) { closed = true; break; }
        if (done[nxt[0]]) break;
        [i, from] = nxt;
      }
      const junction = (v) => ((inc.get(v) || []).length > 2 ? v : -1);
      return { pts, closed, ends: closed ? [-1, -1] : [first ? -1 : junction(vs), junction(ve)] };
    };
    for (let i = 0; i < edges.length; i++) for (const end of [0, 1]) if (!done[i] && !link.has(key(i, end))) paths.push(walk(i, end));
    for (let i = 0; i < edges.length; i++) if (!done[i]) paths.push(walk(i, 0));
    return { paths, reach: (v) => rad[v] };
  }

  /** El adelgazamiento tuerce las puntas hacia una esquina del trazo: se prolonga la dirección previa. */
  function straightenTips(p, ends, radiusAt, scale) {
    for (const side of [0, 1]) {
      if (ends[side] >= 0) continue;
      const q = side ? p.slice().reverse() : p.slice();
      const cut = Math.round(2 + radiusAt(q[Math.min(q.length - 1, 4)]) * 0.9), m = Math.round(10 * scale);
      if (q.length < cut + m + 4) continue;
      const L = fitLine(q, cut, cut + m);
      if (L.max > 0.6 * scale) continue;
      const s = (q[0].x - L.x) * L.dx + (q[0].y - L.y) * L.dy, tip = { x: L.x + s * L.dx, y: L.y + s * L.dy };
      const r = resample([tip, q[cut]], false, 1).concat(q.slice(cut + 1));
      p = side ? r.reverse() : r;
    }
    return p;
  }

  function strokesToPaths(m, W, H, set, scale, radiusAt, refine, gapFor) {
    thin(m, W, H);
    const { paths, reach } = graphPaths(skeletonGraph(m, W, H), radiusAt, set.spurLength * scale, scale);
    const min = Math.max(2, set.minPathLength * scale), out = [], ends = [];
    for (const s of paths) {
      if (s.pts.length < 2 || polyLength(s.pts, s.closed) < min) continue;
      let p = resample(s.pts, s.closed, 1);
      if (p.length < 2) continue;
      p = refine(smoothPoints(p, s.closed, 1.3), s.closed);
      if (!s.closed) p = straightenTips(p, s.ends, radiusAt, scale);
      const fit = fitPath(p, s.closed, set, scale, { gap: gapFor(p), presmooth: 1.4 });
      if (!fit.segs.length) continue;
      const path = buildPath(fit, s.closed, "open", set, scale);
      if (path.lengthPx < min) continue;
      out.push(path); ends.push(s.ends);
    }
    // Los ramales terminan exactamente sobre el trazo al que llegan (sin huecos ni sobrantes).
    out.forEach((path, i) => {
      let moved = false;
      ends[i].forEach((v, side) => {
        if (v < 0) return;
        const segs = path.segs, last = segs[segs.length - 1], q = side ? last.p1 : path.start;
        let best = 2.5 * scale + reach(v), hit = null;
        out.forEach((o, j) => {
          if (j === i || q.x < o.bbox.minX - best || q.x > o.bbox.maxX + best || q.y < o.bbox.minY - best || q.y > o.bbox.maxY + best) return;
          const f = o.flat, m = f.length;
          for (let k = o.closed ? 0 : 1; k < m; k++) {
            const a = f[(k - 1 + m) % m], b = f[k], d = distToSeg(q, a, b);
            if (d < best) {
              best = d;
              const l = (b.x - a.x) ** 2 + (b.y - a.y) ** 2, t = l ? Math.max(0, Math.min(1, ((q.x - a.x) * (b.x - a.x) + (q.y - a.y) * (b.y - a.y)) / l)) : 0;
              hit = lerp(a, b, t);
            }
          }
        });
        if (!hit || dist(hit, q) < 1e-3) return;
        const dx = hit.x - q.x, dy = hit.y - q.y;
        if (side) { if (last.cp2) last.cp2 = { x: last.cp2.x + dx, y: last.cp2.y + dy }; last.p1 = hit; }
        else { if (segs[0].cp1) segs[0].cp1 = { x: segs[0].cp1.x + dx, y: segs[0].cp1.y + dy }; path.start = hit; }
        moved = true;
      });
      if (moved) out[i] = buildPath(path, path.closed, path.kind, set, scale);
    });
    return out;
  }

  const sampler = (g, w, h) => (x, y) => {
    x -= 0.5; y -= 0.5;
    x = x < 0 ? 0 : x > w - 1.001 ? w - 1.001 : x; y = y < 0 ? 0 : y > h - 1.001 ? h - 1.001 : y;
    const i = x | 0, j = y | 0, u = x - i, v = y - j, k = j * w + i;
    return (g[k] * (1 - u) + g[k + 1] * u) * (1 - v) + (g[k + w] * (1 - u) + g[k + w + 1] * u) * v;
  };
  const padMask = (m, w, h) => { const o = new Uint8Array((w + 2) * (h + 2)); for (let y = 0; y < h; y++) o.set(m.subarray(y * w, y * w + w), (y + 1) * (w + 2) + 1); return o; };

  /**
   * Desplaza cada punto sobre su normal según shift(punto, normal). Donde no hay medida
   * fiable (null: cruces, puntas) se interpola el desplazamiento de los puntos vecinos.
   */
  function shiftAlongNormal(p, closed, shift) {
    const n = p.length, off = new Array(n).fill(null), ok = [];
    for (let i = 0; i < n; i++) {
      if (!closed && (i < 2 || i > n - 3)) continue;
      const a = p[closed ? (i - 4 + n) % n : Math.max(0, i - 4)], b = p[closed ? (i + 4) % n : Math.min(n - 1, i + 4)];
      const t = unit(b.x - a.x, b.y - a.y), s = shift(p[i], { x: -t.y, y: t.x });
      if (s !== null) { off[i] = { x: -t.y * s, y: t.x * s }; ok.push(i); }
    }
    if (!ok.length) return p;
    for (let k = 0; k <= ok.length; k++) {
      let a = k ? ok[k - 1] : closed ? ok[ok.length - 1] - n : -1, b = k < ok.length ? ok[k] : closed ? ok[0] + n : n;
      const A = off[(a + n) % n], B = off[b % n];
      const from = !closed && !k ? B : A, to = !closed && k === ok.length ? A : B;
      for (let i = Math.max(0, a + 1); i < Math.min(n, b); i++) off[i] = lerp(from, to, (i - a) / (b - a));
    }
    return p.map((q, i) => ({ x: q.x + off[i].x, y: q.y + off[i].y }));
  }

  // ---------- Modo línea central ----------

  function traceCenterline(img, set, scale) {
    const { width: w, height: h, data } = img, nr = set.noiseReduction / 100, n = w * h;
    const g = blur(data, w, h, (0.3 + nr * 1.7) * scale), thr = set.threshold;
    let mask = new Uint8Array(n);
    for (let i = 0; i < n; i++) mask[i] = (set.invert ? g[i] > thr : g[i] < thr) ? 1 : 0;
    if (set.gapClose > 0) mask = closeGaps(mask, w, h, set.gapClose * scale);
    despeckle(mask, w, h, Math.round((4 + nr * nr * 160) * scale * scale), Math.round((4 + nr * nr * 140) * scale * scale));
    const D = distanceMap(mask, w, h), at = sampler(g, w, h);
    const radiusAt = (q) => {
      const x = Math.round(q.x - 0.5), y = Math.round(q.y - 0.5);
      let r = 0.5;
      for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) if (x + i >= 0 && y + j >= 0 && x + i < w && y + j < h) r = Math.max(r, D[(y + j) * w + x + i]);
      return r;
    };
    const ink = (x, y) => (set.invert ? at(x, y) - thr : thr - at(x, y));
    // Centro real del trazo: punto medio entre sus dos bordes medidos sobre los grises.
    const refine = (p, closed) => shiftAlongNormal(p, closed, (q, nrm) => {
      const R = radiusAt(q), lim = 1.7 * R + 2;
      const edge = (s) => {
        let prev = ink(q.x, q.y);
        if (prev <= 0) return null;
        for (let d = 0.5; d <= lim; d += 0.5) {
          const v = ink(q.x + nrm.x * s * d, q.y + nrm.y * s * d);
          if (v <= 0) return d - 0.5 + (0.5 * prev) / (prev - v);
          prev = v;
        }
        return null;
      };
      const a = edge(1), b = edge(-1);
      if (a === null || b === null || a + b > 2.5 * R + 1.5) return null;
      const s = (a - b) / 2;
      return Math.abs(s) > 1.5 ? null : s;
    });
    const gapFor = (p) => { const r = p.filter((_, i) => i % 5 === 0).map(radiusAt).sort((a, b) => a - b); return Math.min(1.2 * scale + 0.8 * r[r.length >> 1], 9 * scale); };
    return strokesToPaths(padMask(mask, w, h), w + 2, h + 2, set, scale, radiusAt, refine, gapFor);
  }

  // ---------- Modo bordes (Canny) ----------

  function gradient(img, set, scale) {
    const { width: w, height: h } = img, g = blur(img.data, w, h, (0.7 + (set.noiseReduction / 100) * 2.2) * scale);
    const mag = new Float32Array(w * h), gx = new Float32Array(w * h), gy = new Float32Array(w * h);
    for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
      const i = y * w + x, a = g[i - w - 1], b = g[i - w], c = g[i - w + 1], d = g[i - 1], e = g[i + 1], f = g[i + w - 1], k = g[i + w], l = g[i + w + 1];
      const u = c + 2 * e + l - a - 2 * d - f, v = f + 2 * k + l - a - 2 * b - c;
      gx[i] = u; gy[i] = v; mag[i] = hypot(u, v) * scale;
    }
    return { mag, gx, gy };
  }

  function traceEdges(img, set, scale) {
    const { width: w, height: h } = img, W = w + 2, H = h + 2;
    const { mag, gx, gy } = gradient(img, set, scale);
    const hi = 20 + (set.threshold / 255) * 420, lo = hi * 0.42, m = new Uint8Array(W * H), st = [];
    for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
      const i = y * w + x, v = mag[i];
      if (v < lo) continue;
      const ax = Math.abs(gx[i]), ay = Math.abs(gy[i]);
      const o = ay <= 0.41421356 * ax ? 1 : ax <= 0.41421356 * ay ? w : gx[i] > 0 === gy[i] > 0 ? w + 1 : w - 1;
      if (v < mag[i + o] || v < mag[i - o]) continue;
      const j = (y + 1) * W + x + 1;
      if (v >= hi) { m[j] = 1; st.push(j); } else m[j] = 2;
    }
    while (st.length) { const i = st.pop(); for (const d of [-W - 1, -W, -W + 1, -1, 1, W - 1, W, W + 1]) if (m[i + d] === 2) { m[i + d] = 1; st.push(i + d); } }
    for (let i = 0; i < m.length; i++) if (m[i] === 2) m[i] = 0;
    const at = sampler(mag, w, h);
    // Máximo del gradiente con precisión subpíxel (parábola sobre la normal).
    const refine = (p, closed) => shiftAlongNormal(p, closed, (q, k) => {
      const a = at(q.x - k.x, q.y - k.y), b = at(q.x, q.y), c = at(q.x + k.x, q.y + k.y), d = a - 2 * b + c;
      if (d >= -1e-6) return null;
      const s = (a - c) / (2 * d);
      return Math.abs(s) > 1 ? null : s;
    });
    return strokesToPaths(m, W, H, set, scale, () => 1, refine, () => 1.6 * scale);
  }

  /** Sensibilidad sugerida para bordes, según la distribución del gradiente. */
  function autoEdgeThreshold(img, noiseReduction) {
    const scale = Math.max(img.width, img.height) / 1000, { mag } = gradient(img, { noiseReduction }, scale);
    const vals = [];
    for (let i = 0; i < mag.length; i += 3) if (mag[i] > 12) vals.push(mag[i]);
    if (vals.length < 50) return 40;
    const v = Uint8Array.from(vals, (x) => Math.min(255, x / 4)), t = otsu(v) * 4;
    return Math.max(5, Math.min(170, Math.round(((t * 0.6 - 20) / 420) * 255)));
  }

  function trace(img, settings) {
    const now = () => (typeof performance !== "undefined" ? performance.now() : Date.now()), t0 = now();
    const scale = Math.max(0.35, Math.max(img.width, img.height) / 1000);
    const f = settings.mode === "outline" ? traceOutline : settings.mode === "edges" ? traceEdges : traceCenterline;
    const paths = f(img, settings, scale);
    paths.forEach((p, i) => (p.id = i + 1));
    return { paths, width: img.width, height: img.height, processingMs: Math.round(now() - t0) };
  }

  // ---------- Orden, estadísticas y exportación ----------

  function reversePath(p) {
    const segs = [];
    for (let i = p.segs.length - 1; i >= 0; i--) {
      const s = p.segs[i], to = i ? p.segs[i - 1].p1 : p.start;
      segs.push(s.type === "line" ? { type: "line", p1: to } : { type: "cubic", cp1: s.cp2, cp2: s.cp1, p1: to });
    }
    return { ...p, points: p.points.slice().reverse(), flat: p.flat.slice().reverse(), start: p.segs[p.segs.length - 1].p1, segs };
  }

  function inside(q, poly) {
    let r = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const a = poly[i], b = poly[j];
      if (a.y > q.y !== b.y > q.y && q.x < ((b.x - a.x) * (q.y - a.y)) / (b.y - a.y) + a.x) r = !r;
    }
    return r;
  }

  /** De adentro hacia afuera y, en cada nivel, siempre al trazo más cercano. */
  function orderPaths(paths, height) {
    if (paths.length < 2) return paths.slice();
    const closed = paths.filter((p) => p.closed), levels = new Map();
    for (const p of paths) {
      let depth = 0;
      const q = p.flat[0], b = p.bbox;
      for (const c of closed) {
        const o = c.bbox;
        if (c !== p && b.minX > o.minX && b.maxX < o.maxX && b.minY > o.minY && b.maxY < o.maxY && inside(q, c.flat)) depth++;
      }
      const key = depth * 10 + (p.kind === "inner" ? 2 : p.kind === "open" ? 1 : 0);
      if (!levels.has(key)) levels.set(key, []);
      levels.get(key).push(p);
    }
    const out = [];
    let cur = { x: 0, y: height };
    for (const key of [...levels.keys()].sort((a, b) => b - a)) {
      const list = levels.get(key), n = list.length, used = new Uint8Array(n);
      for (let k = 0; k < n; k++) {
        let best = Infinity, bi = 0, flip = false;
        for (let i = 0; i < n; i++) {
          if (used[i]) continue;
          const p = list[i], a = p.start, d = (a.x - cur.x) ** 2 + (a.y - cur.y) ** 2;
          if (d < best) { best = d; bi = i; flip = false; }
          if (!p.closed) { const e = p.segs[p.segs.length - 1].p1, g = (e.x - cur.x) ** 2 + (e.y - cur.y) ** 2; if (g < best) { best = g; bi = i; flip = true; } }
        }
        used[bi] = 1;
        const p = flip ? reversePath(list[bi]) : list[bi];
        out.push(p);
        cur = p.closed ? p.start : p.segs[p.segs.length - 1].p1;
      }
    }
    return out;
  }

  const nodeCount = (p, curves) => (curves ? p.segs.length + (p.closed ? 0 : 1) : p.points.length);

  function stats(paths, width, height, exp) {
    const sx = width ? exp.width / width : 1, sy = height ? exp.height / height : 1, curves = exp.curveType === "bezier";
    const r = { pathCount: paths.length, nodeCount: 0, closedCount: 0, openCount: 0, outerCount: 0, innerCount: 0, cutLengthPhysical: 0, travelLengthPhysical: 0 };
    let x = 0, y = height;
    for (const p of paths) {
      r.nodeCount += nodeCount(p, curves);
      p.closed ? r.closedCount++ : r.openCount++;
      if (p.kind === "outer") r.outerCount++; else if (p.kind === "inner") r.innerCount++;
      const f = p.flat, n = f.length;
      r.travelLengthPhysical += hypot((f[0].x - x) * sx, (f[0].y - y) * sy);
      for (let i = 1; i < n; i++) r.cutLengthPhysical += hypot((f[i].x - f[i - 1].x) * sx, (f[i].y - f[i - 1].y) * sy);
      if (p.closed) r.cutLengthPhysical += hypot((f[0].x - f[n - 1].x) * sx, (f[0].y - f[n - 1].y) * sy);
      const e = p.closed ? f[0] : f[n - 1];
      x = e.x; y = e.y;
    }
    return r;
  }

  /** Bulge DXF del arco que pasa por a, m y b (m = punto medio de la curva). */
  function arcFrom(a, m, b) {
    const cx = (a.x + b.x) / 2, cy = (a.y + b.y) / 2, c = dist(a, b);
    if (c < 1e-9) return 0;
    // Altura firmada sobre la cuerda; en DXF el bulge positivo gira en sentido antihorario.
    const s = ((m.x - cx) * (b.y - a.y) - (m.y - cy) * (b.x - a.x)) / c;
    return (2 * s) / c;
  }

  /** Aproxima una cúbica con arcos tangentes al recorrido; añade {x,y,bulge} de cada tramo. */
  function cubicToArcs(a, c1, c2, b, tol, out, depth) {
    const m = bez(a, c1, c2, b, 0.5), bulge = arcFrom(a, m, b), chord = dist(a, b);
    let ok = chord > 1e-9 && Math.abs(bulge) < 0.6;
    if (ok) {
      if (Math.abs(bulge) < 1e-4) { for (const t of [0.2, 0.35, 0.65, 0.8]) ok = ok && distToSeg(bez(a, c1, c2, b, t), a, b) <= tol; }
      else {
        const R = (chord * (1 + bulge * bulge)) / (4 * bulge), h = (chord / 2) * ((1 - bulge * bulge) / (2 * bulge));
        const ux = (b.x - a.x) / chord, uy = (b.y - a.y) / chord, cx = (a.x + b.x) / 2 - uy * h, cy = (a.y + b.y) / 2 + ux * h;
        for (const t of [0.12, 0.25, 0.38, 0.62, 0.75, 0.88]) { const q = bez(a, c1, c2, b, t); ok = ok && Math.abs(hypot(q.x - cx, q.y - cy) - Math.abs(R)) <= tol; }
      }
    }
    if (ok || depth > 9) { out.push({ x: b.x, y: b.y, bulge: Math.abs(bulge) < 1e-4 ? 0 : bulge }); return; }
    const p = lerp(a, c1, 0.5), q = lerp(c1, c2, 0.5), r = lerp(c2, b, 0.5), s = lerp(p, q, 0.5), t = lerp(q, r, 0.5);
    cubicToArcs(a, p, s, m, tol, out, depth + 1);
    cubicToArcs(m, t, r, b, tol, out, depth + 1);
  }

  const num = (v, d) => { const k = Math.pow(10, d), r = Math.round(v * k) / k; return Object.is(r, -0) ? "0" : String(r); };

  function pathData(p, sx, sy, curves) {
    const f = (q) => num(q.x * sx, 4) + " " + num(q.y * sy, 4), out = [];
    if (curves) {
      out.push("M" + f(p.start));
      p.segs.forEach((s, i) => {
        if (s.type === "cubic") out.push(`C${f(s.cp1)} ${f(s.cp2)} ${f(s.p1)}`);
        else if (!(p.closed && i === p.segs.length - 1)) out.push("L" + f(s.p1));
      });
    } else p.points.forEach((q, i) => out.push((i ? "L" : "M") + f(q)));
    if (p.closed) out.push("Z");
    return out.join(" ");
  }

  function toSvg(paths, width, height, set, exp) {
    const w = Math.max(0.1, exp.width), h = Math.max(0.1, exp.height), sx = width ? w / width : 1, sy = height ? h / height : 1;
    const u = exp.unit, curves = exp.curveType === "bezier", stroke = num(Math.max(0.001, u === "in" ? exp.strokeWidthMm / 25.4 : exp.strokeWidthMm), 4);
    const mode = set.mode === "centerline" ? "linea-central" : set.mode === "outline" ? "contorno" : "bordes";
    const out = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      `<\!-- Generado por TrazadorCNC | Modo: ${mode} | Trazos: ${paths.length} | Escala: ${num(w, 2)}x${num(h, 2)} ${u} -->`,
      `<svg xmlns="http://www.w3.org/2000/svg" version="1.1" width="${num(w, 4)}${u}" height="${num(h, 4)}${u}" viewBox="0 0 ${num(w, 4)} ${num(h, 4)}">`,
    ];
    const group = (id, color, items) => {
      if (!items.length) return;
      out.push(`  <g id="${id}" fill="none" stroke="${color}" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round">`);
      for (const p of items) out.push(`    <path d="${pathData(p, sx, sy, curves)}" />`);
      out.push("  </g>");
    };
    if (exp.separateLayers && new Set(paths.map((p) => p.kind)).size > 1) {
      group("cortes-interiores", "#DC2626", paths.filter((p) => p.kind === "inner"));
      group("trazos-lineales", "#0055FF", paths.filter((p) => p.kind === "open"));
      group("cortes-exteriores", "#000000", paths.filter((p) => p.kind === "outer"));
    } else group("corte-cnc", "#000000", paths);
    out.push("</svg>");
    return out.join("\n");
  }

  /** DXF R12: rectas y arcos reales (bulge) en polilíneas y entidades CIRCLE para los círculos. */
  function toDxf(paths, width, height, set, exp) {
    const w = Math.max(0.1, exp.width), h = Math.max(0.1, exp.height), mm = exp.unit === "mm", sx = width ? w / width : 1, sy = height ? h / height : 1;
    const curves = exp.curveType === "bezier", tol = mm ? 0.01 : 0.01 / 25.4, dec = mm ? 4 : 6, uniform = Math.abs(sx / sy - 1) < 0.003;
    const o = [], put = (...a) => { for (let i = 0; i < a.length; i += 2) o.push(String(a[i]), String(a[i + 1])); };
    put(0, "SECTION", 2, "HEADER", 9, "$ACADVER", 1, "AC1009", 9, "$INSBASE", 10, "0.0", 20, "0.0", 30, "0.0", 9, "$EXTMIN", 10, "0.0", 20, "0.0", 30, "0.0",
      9, "$EXTMAX", 10, num(w, dec), 20, num(h, dec), 30, "0.0", 9, "$INSUNITS", 70, mm ? 4 : 1, 9, "$MEASUREMENT", 70, mm ? 1 : 0, 0, "ENDSEC",
      0, "SECTION", 2, "TABLES", 0, "TABLE", 2, "LTYPE", 70, 1, 0, "LTYPE", 2, "CONTINUOUS", 70, 0, 3, "Solid line", 72, 65, 73, 0, 40, "0.0", 0, "ENDTAB");
    const layers = exp.separateLayers ? [["0", 7], ["INTERIOR", 1], ["LINEAL", 5], ["EXTERIOR", 7]] : [["0", 7], ["CORTE", 7]];
    put(0, "TABLE", 2, "LAYER", 70, layers.length);
    for (const [name, color] of layers) put(0, "LAYER", 2, name, 70, 0, 62, color, 6, "CONTINUOUS");
    put(0, "ENDTAB", 0, "ENDSEC", 0, "SECTION", 2, "ENTITIES");
    const T = (q) => ({ x: q.x * sx, y: h - q.y * sy });
    for (const p of paths) {
      const layer = exp.separateLayers ? (p.kind === "inner" ? "INTERIOR" : p.kind === "open" ? "LINEAL" : "EXTERIOR") : "CORTE";
      if (curves && p.circle && uniform) {
        const c = T({ x: p.circle.cx, y: p.circle.cy });
        put(0, "CIRCLE", 8, layer, 10, num(c.x, dec), 20, num(c.y, dec), 30, "0.0", 40, num((p.circle.r * (sx + sy)) / 2, dec));
        continue;
      }
      let v;
      if (curves) {
        v = [{ ...T(p.start), bulge: 0 }];
        let a = v[0];
        for (const s of p.segs) {
          const b = T(s.p1);
          if (s.type === "line") v.push({ ...b, bulge: 0 });
          else cubicToArcs(a, T(s.cp1), T(s.cp2), b, tol, v, 0);
          a = b;
        }
        // En DXF el bulge pertenece al vértice inicial de cada tramo.
        for (let i = 0; i < v.length - 1; i++) v[i].bulge = v[i + 1].bulge;
        v[v.length - 1].bulge = 0;
        if (p.closed && v.length > 2) v.pop();
      } else v = p.points.map((q) => ({ ...T(q), bulge: 0 }));
      if (v.length < 2) continue;
      put(0, "POLYLINE", 8, layer, 66, 1, 10, "0.0", 20, "0.0", 30, "0.0", 70, p.closed ? 1 : 0);
      for (const q of v) {
        put(0, "VERTEX", 8, layer, 10, num(q.x, dec), 20, num(q.y, dec), 30, "0.0");
        if (q.bulge) put(42, num(q.bulge, 6));
      }
      put(0, "SEQEND", 8, layer);
    }
    put(0, "ENDSEC", 0, "EOF");
    return o.join("\r\n") + "\r\n";
  }

  return { trace, otsu, autoEdgeThreshold, orderPaths, stats, nodeCount, toSvg, toDxf };
}
if (typeof module !== "undefined") module.exports = createTraceEngine();
