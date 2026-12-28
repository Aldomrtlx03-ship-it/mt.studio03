// Traza figuras de geometría conocida y mide cuánto se aparta el resultado (en px sobre 1000).
const test = require("node:test"), assert = require("node:assert");
const engine = require("../src/engine.js"), { outline, center, raster } = require("./shapes.js");

const base = { noiseReduction: 20, smoothing: 45, simplify: 0.9, invert: false, minPathLength: 6, spurLength: 7, gapClose: 0 };
const exp = { unit: "mm", width: 200, height: 200, strokeWidthMm: 0.1, curveType: "bezier", separateLayers: true };
const run = (g, mode, extra) => engine.trace(g, { ...base, mode, threshold: engine.otsu(g.data), ...extra }).paths;
const nodes = (paths) => paths.reduce((n, p) => n + p.segs.length, 0);
const maxError = (paths, f) => Math.max(...paths.flatMap((p) => p.flat.map((q) => Math.abs(f(q.x, q.y)))));

const limits = { circulo: [1, 4, 0.2], circulo_chico: [1, 4, 0.2], estrella: [1, 10, 0.3], placa: [4, 26, 0.5], rect: [1, 4, 0.2] };
for (const [name, [count, maxNodes, tol]] of Object.entries(limits)) test(`contorno: ${name}`, () => {
  const p = run(raster(outline[name]), "outline");
  assert.equal(p.length, count);
  assert.ok(nodes(p) <= maxNodes, `nodos ${nodes(p)}`);
  assert.ok(maxError(p, outline[name]) < tol, `error ${maxError(p, outline[name])}`);
});

const strokes = { cruz: 2, anillo: 1, ele: 1, te: 2 };
for (const [name, count] of Object.entries(strokes)) test(`línea central: ${name}`, () => {
  const c = center[name], p = run(raster((x, y) => c.d(x, y) - c.w / 2), "centerline");
  assert.equal(p.length, count);
  // Desvío lateral a lo largo del trazo; las puntas pueden variar hasta 1 px en longitud.
  let side = 0;
  for (const s of p) for (let i = 1; i < s.flat.length; i++) for (let t = 0.02; t < 0.99; t += 0.02) {
    const a = s.flat[i - 1], b = s.flat[i];
    side = Math.max(side, c.d(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t));
  }
  assert.ok(side < 0.3, `desvío lateral ${side}`);
  assert.ok(maxError(p, c.d) < 1, `punta ${maxError(p, c.d)}`);
});

test("las diagonales finas no desaparecen", () => {
  const k = 1.5556, d = (x, y) => Math.min(Math.abs(x - y) / Math.SQRT2, Math.abs(x + y - 1000) / Math.SQRT2, Math.abs(x - 500));
  const f = (x, y) => Math.max(d(x, y) - 4.5 * k, Math.hypot(x - 500, y - 500) - 350);
  const p = run(raster(f), "centerline");
  assert.equal(p.length, 3);
  for (const s of p) assert.ok(s.lengthPx > 670, `largo ${s.lengthPx}`);
});

test("ruido y poco contraste", () => {
  assert.ok(maxError(run(raster(outline.placa, 1000, 1000, 25, 230, 40), "outline"), outline.placa) < 0.6);
});

test("DXF usa CIRCLE y arcos; con proporción alterada evita CIRCLE", () => {
  const p = run(raster(outline.placa), "outline");
  const dxf = engine.toDxf(p, 1000, 1000, base, exp);
  assert.equal(dxf.match(/\r\nCIRCLE\r\n/g).length, 2);
  assert.match(dxf, /\r\n42\r\n/);
  assert.doesNotMatch(engine.toDxf(p, 1000, 1000, base, { ...exp, height: 120 }), /CIRCLE/);
});

test("el orden de corte deja el exterior al final y conserva la geometría al invertir trazos", () => {
  const p = run(raster(outline.placa), "outline");
  assert.equal(engine.orderPaths(p, 1000).at(-1).kind, "outer");
  const c = center.cruz, q = engine.orderPaths(run(raster((x, y) => c.d(x, y) - 7), "centerline"), 1000);
  for (const s of q) { assert.deepEqual(s.segs.at(-1).p1, s.flat.at(-1)); assert.deepEqual(s.start, s.flat[0]); }
});
