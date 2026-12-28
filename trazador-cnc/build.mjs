// Une src/ en un único index.html listo para publicar.  Uso: npm install && npm run build
import { readFileSync, writeFileSync } from "node:fs";
import { transformSync } from "esbuild";

const read = (f) => readFileSync(new URL(f, import.meta.url), "utf8");
const source = ["engine", "imaging", "app"].map((f) => read(`./src/${f}.js`)).join("\n");
const js = transformSync(source, { minify: true, format: "iife", target: "es2020", charset: "utf8" }).code
  // "<!--" y "</script" dentro de un <script> confunden al navegador.
  .replaceAll("<!--", "\\x3C!--")
  .replaceAll("</script", "<\\/script");
const html = read("./src/template.html")
  .replace("/*__CSS__*/", () => read("./src/styles.css"))
  .replace("/*__JS__*/", () => js);
writeFileSync(new URL("./index.html", import.meta.url), html);
console.log(`index.html: ${(html.length / 1024).toFixed(0)} KB`);
