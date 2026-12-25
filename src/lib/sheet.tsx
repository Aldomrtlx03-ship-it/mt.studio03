import { ImageResponse } from "next/og";
import type { ReactElement, ReactNode } from "react";
import type { Quote, QuoteItem, Settings } from "@/db/schema";
import type { SavedDesign } from "@/lib/data";
import { DEFAULT_NOTE, emptyDesign, type SheetTheme } from "@/lib/design";
import * as fontData from "@/lib/fonts-data";
import { logoHorizontal, logoIcon } from "@/lib/logo-data";
import { folio, formatDate, formatMoney, formatNumber } from "@/lib/utils";

/*
 * Lámina de cotización (1536 × 1024). Es la única fuente visual: la pantalla,
 * la imagen para compartir y el PDF usan este mismo render.
 */
export const SHEET_W = 1536;
export const SHEET_H = 1024;

const BRAND_INK = "#111312";
const LINE_LIMIT_NOTE = 260;

interface Palette {
  strong: string;
  heading: string;
  label: string;
  body: string;
  rule: string;
  panel: string;
  check: string;
  bg: string;
  waveA: string;
  waveB: string;
  star: [string, string];
  wall: string;
}

const PALETTES: Record<SheetTheme, Palette> = {
  violeta: {
    strong: "#06186b",
    heading: "#0a2fa3",
    label: "#1a2f7d",
    body: "#1747b0",
    rule: "#6d5bd0",
    panel: "#e9e6fc",
    check: "#c06af2",
    bg: "#fbfbff",
    waveA: "#e4dffb",
    waveB: "#d3cdf8",
    star: ["#c05cf5", "#6a6cf6"],
    wall: "linear-gradient(135deg, #4b4a55 0%, #33323b 55%, #24232b 100%)",
  },
  rosa: {
    strong: "#a3004f",
    heading: "#cc0a66",
    label: "#b0175f",
    body: "#b0175f",
    rule: "#e0509b",
    panel: "#fbe4f0",
    check: "#f73fa0",
    bg: "#fff8fc",
    waveA: "#fbd9ea",
    waveB: "#f6c3dd",
    star: ["#ff4fa8", "#f48fc4"],
    wall: "linear-gradient(135deg, #a65570 0%, #8a3f5b 55%, #6b2c45 100%)",
  },
};

const ICONS: Record<string, string> = {
  text: "M12 20h9 M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z M15 5l3 3",
  size: "M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z M14 7h3v3 M17 7l-4 4 M10 17H7v-3 M7 17l4-4",
  layers: "M12 2 2 7l10 5 10-5Z M2 12l10 5 10-5 M2 17l10 5 10-5",
  base: "M5 5h14v14H5Z M8 8h.01 M16 8h.01 M8 16h.01 M16 16h.01",
  bulb: "M9 18h6 M10 21h4 M9 18c0-2-3-3.200-3-7a6 6 0 0 1 12 0c0 3.800-3 5-3 7 M12 1v1 M3 4l1 1 M21 4l-1 1 M1 11h1 M22 11h1",
  star: "M12 2l3.100 6.300 6.900 1-5 4.900 1.200 6.800L12 17.800 5.800 21 7 14.200 2 9.300l6.900-1Z",
  wrench: "M14.700 6.300a1 1 0 0 0 0 1.400l1.600 1.600a1 1 0 0 0 1.400 0l3.800-3.800a6 6 0 0 1-7.900 7.900l-6.900 6.900a2.100 2.100 0 0 1-3-3l6.900-6.900a6 6 0 0 1 7.900-7.900Z",
  ruler: "M3 9h18v7H3Z M7 9v3 M11 9v4 M15 9v3 M19 9v3",
  tag: "M12.600 2.600A2 2 0 0 0 11.200 2H4a2 2 0 0 0-2 2v7.200a2 2 0 0 0 .6 1.400l8.700 8.700a2.400 2.400 0 0 0 3.400 0l6.600-6.600a2.400 2.400 0 0 0 0-3.400Z M7 7h.01",
  dot: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z",
  check: "M4 13l5 5L20 5",
};

/** Las fuentes incrustadas solo traen caracteres latinos (sin emojis). */
function clean(text: string | null | undefined): string {
  return (text ?? "")
    .replace(/[\u2009\u200A\u202F\u2007\u00A0]/g, " ")
    .replace(/[^\x20-\x7E\xA1-\xFF\u2013\u2014\u2018\u2019\u201C\u201D\u2022\u2026\n]/g, "")
    .trim();
}

function truncate(text: string, max: number) {
  return text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text;
}

function fit(text: string, width: number, max: number, min: number, ratio: number) {
  return Math.max(min, Math.min(max, width / (Math.max(text.length, 1) * ratio)));
}

/** Tamaño de letra y texto recortado para que quepa en un renglón. Se evita
 *  overflow:hidden porque cada máscara hace mucho más lento el render. */
function fitLine(value: string, width: number, max: number, min: number, ratio = 0.52) {
  const size = fit(value, width, max, min, ratio);
  return { size, value: truncate(value, Math.floor(width / (size * ratio))) };
}

function price(amount: number, s: Settings) {
  try {
    return new Intl.NumberFormat(s.locale, {
      style: "currency",
      currency: s.currency,
      currencyDisplay: "narrowSymbol",
      minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
      maximumFractionDigits: 2,
    }).format(amount);
  } catch {
    return formatMoney(amount, s.currency, s.locale);
  }
}

function neonColor(lighting: string, theme: SheetTheme) {
  const t = lighting.toLowerCase();
  if (/rosa|fucsia|pink|magenta/.test(t)) return { core: "#ffe9f6", glow: "#ff2fa5" };
  if (/rojo/.test(t)) return { core: "#ffe5e2", glow: "#ff2a2a" };
  if (/azul|celeste/.test(t)) return { core: "#e6f4ff", glow: "#2a8bff" };
  if (/verde/.test(t)) return { core: "#e8ffee", glow: "#22e06a" };
  if (/morado|violeta|lila/.test(t)) return { core: "#f4e9ff", glow: "#a047ff" };
  if (/naranja/.test(t)) return { core: "#fff0e2", glow: "#ff7a1a" };
  if (/c[aá]lid|amarill/.test(t)) return { core: "#fff8e2", glow: "#ffc247" };
  if (/blanc/.test(t) || theme === "violeta") return { core: "#ffffff", glow: "#cfdcff" };
  return { core: "#ffe9f6", glow: "#ff2fa5" };
}

/** Reparte el texto en renglones equilibrados para la vista de neón simulada. */
function neonLines(text: string) {
  const words = truncate(text, 48).split(/\s+/).filter(Boolean);
  const total = words.join(" ").length;
  const target = total <= 12 ? 12 : total <= 26 ? Math.ceil(total / 2) + 2 : Math.ceil(total / 3) + 2;
  const lines: string[] = [];
  for (const word of words) {
    const last = lines[lines.length - 1];
    if (last !== undefined && `${last} ${word}`.length <= target) {
      lines[lines.length - 1] = `${last} ${word}`;
    } else {
      lines.push(word);
    }
  }
  return lines;
}

/** true cuando la lámina no alcanza a mostrar todo y el PDF debe llevar el detalle. */
export function sheetNeedsDetail(quote: Quote, items: QuoteItem[], s: Settings) {
  return (
    items.length > 1 ||
    Boolean(s.terms) ||
    clean(quote.notes).length > LINE_LIMIT_NOTE
  );
}

function buildSheet(
  quote: Quote,
  items: QuoteItem[],
  s: Settings,
  saved: SavedDesign | null,
  scale: number,
): ReactElement {
  const d = saved?.data ?? emptyDesign();
  const photo = saved?.photo ?? null;
  const c = PALETTES[d.theme];
  const u = (n: number) => n * scale;

  // ---------- Contenido ----------
  const title = truncate(
    clean(d.title) || clean(d.isSign ? d.signText : "") || clean(items[0]?.name) || "COTIZACIÓN",
    60,
  ).toUpperCase();
  const subtitle = clean(d.subtitle).toUpperCase();

  let rows: Array<{ icon: string; label: string; value: string }>;
  if (d.isSign) {
    const w = clean(d.width);
    const h = clean(d.height);
    const size = [w && `${w} cm (ancho)`, h && `${h} cm (alto)`].filter(Boolean).join(" × ");
    rows = [
      { icon: "text", label: "Texto", value: clean(d.signText) },
      { icon: "size", label: "Medida final aproximada", value: size },
      { icon: "layers", label: "Tipografía", value: clean(d.typography) },
      { icon: "base", label: "Base", value: clean(d.base) },
      { icon: "bulb", label: "Iluminación", value: clean(d.lighting) },
      { icon: "ruler", label: "Grosor del neón", value: clean(d.thickness) },
      { icon: "ruler", label: "Metros de neón", value: clean(d.meters) },
      { icon: "star", label: "Acabado", value: clean(d.finish) },
      { icon: "wrench", label: "Instalación", value: clean(d.installation) },
    ].filter((r) => r.value);
  } else {
    const max = 7;
    const shown = items.length > max ? items.slice(0, max - 1) : items;
    rows = shown.map((it) => ({
      icon: "dot",
      label: truncate(clean(it.name), 44),
      value: `${formatNumber(it.quantity, s.locale)} ${clean(it.unit)} · ${price(it.total, s)}`,
    }));
    if (items.length > shown.length) {
      rows.push({
        icon: "dot",
        label: `y ${items.length - shown.length} conceptos más`,
        value: price(items.slice(shown.length).reduce((sum, it) => sum + it.total, 0), s),
      });
    }
  }
  const titleFit = fitLine(title, 625, 42, 19, 0.64);
  const step = Math.min(48.5, 340 / Math.max(rows.length, 1));
  const labelW = d.isSign ? 262 : 330;
  const dividerX = 118 + labelW;

  const breakdown: Array<[string, string]> = [["Subtotal", price(quote.subtotal, s)]];
  if (quote.discountAmount > 0) {
    const pct =
      quote.discountType === "percent"
        ? ` (${formatNumber(quote.discountValue, s.locale)}%)`
        : "";
    breakdown.push([`Descuento${pct}`, `- ${price(quote.discountAmount, s)}`]);
  }
  if (quote.applyTax) {
    breakdown.push([
      `${clean(s.taxLabel)} (${formatNumber(quote.taxRate, s.locale)}%)`,
      price(quote.taxAmount, s),
    ]);
  }
  const includes = d.isSign
    ? d.includes.split("\n").map(clean).filter(Boolean).slice(0, 5)
    : [];
  const total = price(quote.total, s);
  const totalSize = fit(`${total} MXN`, 345, 62, 34, 0.54);
  const note = truncate(
    clean(quote.notes) || (d.isSign ? DEFAULT_NOTE : "Precios sujetos a cambio sin previo aviso."),
    LINE_LIMIT_NOTE,
  );
  const noteSize = note.length > 200 ? 17 : note.length > 140 ? 19 : 21;

  // ---------- Piezas ----------
  const box = (x: number, y: number, w: number, h: number) =>
    ({ position: "absolute", left: u(x), top: u(y), width: u(w), height: u(h), display: "flex" }) as const;
  const text = (size: number, color: string, weight: 300 | 400 | 600 | 800 = 400) =>
    ({ fontSize: u(size), color, fontWeight: weight, lineHeight: 1.2 }) as const;
  const line = (x: number, y: number, w: number, h: number, color = c.rule) => (
    <div style={{ ...box(x, y, w, h), backgroundColor: color }} />
  );
  const icon = (name: string, size: number, color: string, stroke = 1.6) => (
    <svg
      width={u(size)}
      height={u(size)}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={ICONS[name]} />
    </svg>
  );
  const oneLine = { display: "flex", whiteSpace: "nowrap" } as const;
  const center = (x: number, y: number, w: number, node: ReactNode, style: object) => (
    <div style={{ ...box(x, y, w, 0), height: "auto", justifyContent: "center", ...style }}>
      {node}
    </div>
  );
  // ---------- Neón simulado (cuando no hay foto) ----------
  const neon = neonColor(d.isSign ? d.lighting : "", d.theme);
  const nLines = neonLines(clean(d.isSign ? d.signText : "") || (d.isSign && clean(d.title)) || "Martel Estudio");
  // Ancho aproximado en em: las mayúsculas de Sacramento son mucho más anchas
  const ems = (l: string) =>
    [...l].reduce((sum, ch) => sum + (/[A-ZÁÉÍÓÚÑ]/.test(ch) ? 0.78 : ch === " " ? 0.25 : 0.4), 0);
  const nSize = Math.min(230, 540 / Math.max(...nLines.map(ems)), 440 / nLines.length);
  // Resplandor con trazos superpuestos (mucho más rápido que un desenfoque)
  const glow = [66, 54, 43, 33, 24, 16, 10].map((w, i) => ({
    w,
    color: neon.glow + Math.round(255 * (0.055 + i * 0.018)).toString(16).padStart(2, "0"),
  }));
  const neonText = (style: object, key?: number) => (
    <div
      key={key}
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        width: u(675),
        height: u(620),
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        transform: "rotate(-7deg)",
        fontFamily: "Sacramento",
        fontSize: u(nSize),
        lineHeight: 1.1,
        ...style,
      }}
    >
      {nLines.map((l, i) => (
        <div key={i} style={{ display: "flex", whiteSpace: "nowrap" }}>
          {l}
        </div>
      ))}
    </div>
  );

  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        width: u(SHEET_W),
        height: u(SHEET_H),
        backgroundColor: c.bg,
        fontFamily: "Outfit",
      }}
    >
      <svg
        style={{ position: "absolute", left: 0, top: 0 }}
        width={u(SHEET_W)}
        height={u(SHEET_H)}
        viewBox={`0 0 ${SHEET_W} ${SHEET_H}`}
      >
        <path d="M1345 0C1385 60 1450 70 1536 118V0Z" fill={c.waveA} />
        <path d="M1440 0C1450 45 1490 70 1536 82V0Z" fill={c.waveB} />
        <path d="M0 884C40 925 125 950 158 1024H0Z" fill={c.waveA} />
        <path d="M0 965C35 975 70 995 84 1024H0Z" fill={c.waveB} />
      </svg>

      {/* Marca */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={logoHorizontal}
        alt=""
        width={u(258)}
        height={u(94)}
        style={{ position: "absolute", left: u(38), top: u(36) }}
      />
      {center(42, 146, 250, "IDEAS QUE ILUMINAN", {
        ...text(14, BRAND_INK, 600),
        letterSpacing: u(4),
      })}
      {line(318, 30, 1.5, 140, c.strong)}
      <div style={{ ...box(354, subtitle ? 30 : 56, 450, 84), ...text(70, c.strong, 800), lineHeight: 1.1 }}>
        COTIZACIÓN
      </div>
      {subtitle ? (
        <div
          style={{
            ...box(358, 112, 440, 44),
            ...text(fit(subtitle, 430, 36, 18, 0.66), c.strong, 600),
          }}
        >
          {subtitle}
        </div>
      ) : null}

      {/* Título */}
      <div style={{ ...box(40, 200, 744, 66), backgroundColor: c.panel, borderRadius: u(14), alignItems: "center" }}>
        <svg style={{ marginLeft: u(20) }} width={u(48)} height={u(48)} viewBox="0 0 48 48">
          <path d="M15 5c1.500 9 4 12 13 14-9 2-11.500 5-13 14-1.500-9-4-12-13-14 9-2 11.500-5 13-14Z" fill={c.star[0]} />
          <path d="M33 21c1.200 7 3 9 10 10.500-7 1.500-8.800 3.500-10 10.500-1.200-7-3-9-10-10.500 7-1.500 8.800-3.500 10-10.500Z" fill={c.star[1]} />
          <path d="M38 3c.8 4.500 2 6 6.500 7-4.500 1-5.700 2.500-6.500 7-.8-4.500-2-6-6.500-7 4.500-1 5.700-2.500 6.500-7Z" fill={c.star[0]} />
        </svg>
        <div style={{ ...text(titleFit.size, c.strong, 800), ...oneLine, marginLeft: u(26) }}>
          {titleFit.value}
        </div>
      </div>

      {/* Especificaciones */}
      <div style={{ ...box(41, 293, 480, 36), ...text(27, c.heading, 800), letterSpacing: u(1) }}>
        {d.isSign ? "ESPECIFICACIONES DEL DISEÑO" : "CONCEPTOS"}
      </div>
      {line(d.isSign ? 514 : 230, 319, d.isSign ? 268 : 552, 1.5)}
      {rows.map((r, i) => {
        const max = Math.min(23, step * 0.55);
        const label = fitLine(r.label, labelW - 10, max, 16);
        const value = fitLine(r.value, 734 - labelW - 96, max, 16);
        return (
        <div key={i} style={{ ...box(50, 340 + i * step, 734, step), alignItems: "center" }}>
          <div style={{ display: "flex", width: u(74) }}>{icon(r.icon, Math.min(40, step - 6), c.strong, 1.4)}</div>
          <div style={{ ...text(label.size, c.label), ...oneLine, width: u(labelW - 10) }}>
            {label.value}
          </div>
          <div style={{ ...text(value.size, c.body), ...oneLine, marginLeft: u(22) }}>
            {value.value}
          </div>
        </div>
        );
      })}
      {line(dividerX, 348, 1.5, Math.max(rows.length * step - 16, 30))}

      {/* Imagen */}
      <div
        style={{
          ...box(822, 41, 675, 620),
          borderRadius: u(14),
          overflow: "hidden",
          alignItems: "center",
          justifyContent: "center",
          ...(photo ? { backgroundColor: c.panel } : { backgroundImage: c.wall }),
        }}
      >
        {photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={photo}
            alt=""
            width={u(675)}
            height={u(620)}
            style={{ objectFit: d.photoContain ? "contain" : "cover", borderRadius: u(14) }}
          />
        ) : (
          <div style={{ display: "flex", position: "relative", width: u(675), height: u(620) }}>
            {glow.map((g, i) =>
              neonText({ color: g.color, WebkitTextStroke: `${u(g.w)}px ${g.color}` }, i),
            )}
            {neonText({ color: neon.core, WebkitTextStroke: `${u(2.5)}px ${neon.core}` })}
          </div>
        )}
      </div>

      {/* Precio */}
      <div style={{ ...box(40, 696, 866, 197), backgroundColor: c.panel, borderRadius: u(16) }} />
      <div style={box(62, 720, 48, 48)}>{icon("tag", 46, c.strong, 1.3)}</div>
      <div style={{ ...box(139, 720, 340, 34), ...text(26, c.heading, 600), letterSpacing: u(1) }}>
        PRECIO TOTAL
      </div>
      <div style={{ ...box(139, 764, 362, 76), ...text(totalSize, c.strong, 800), alignItems: "baseline" }}>
        <span>{total}</span>
        <span style={{ fontSize: u(totalSize * 0.76), marginLeft: u(12) }}>{s.currency}</span>
      </div>
      {includes.length && breakdown.length > 1 ? (
        <div style={{ ...box(140, 842, 364, 44), ...text(15, c.label), flexDirection: "column" }}>
          {[breakdown.slice(0, -1), breakdown.slice(-1)].map((part, i) => (
            <div key={i} style={oneLine}>
              {part.map(([k, v]) => `${k} ${v}`).join(" · ")}
            </div>
          ))}
        </div>
      ) : null}
      {line(510, 714, 1.5, 158)}
      <div style={{ ...box(540, 708, 340, 32), ...text(24, c.heading, 800) }}>
        {includes.length ? "Incluye:" : "Desglose:"}
      </div>
      {includes.length
        ? includes.map((it, i) => {
            const h = Math.min(33.5, 142 / includes.length);
            const f = fitLine(it, 308, 20, 14, 0.51);
            return (
              <div key={i} style={{ ...box(541, 740 + i * h, 352, h), alignItems: "center" }}>
                {icon("check", 25, c.check, 3.2)}
                <div style={{ ...text(f.size, c.body), ...oneLine, marginLeft: u(16) }}>
                  {f.value}
                </div>
              </div>
            );
          })
        : breakdown.map(([k, v], i) => (
            <div
              key={i}
              style={{ ...box(541, 746 + i * 34, 335, 30), ...text(20, c.body), justifyContent: "space-between" }}
            >
              <span>{k}</span>
              <span style={{ fontWeight: 600 }}>{v}</span>
            </div>
          ))}

      {/* Nota */}
      <div style={{ ...box(926, 698, 571, 195), backgroundColor: c.panel, borderRadius: u(16) }} />
      <div style={box(950, 716, 54, 54)}>{icon("bulb", 52, c.strong, 1.2)}</div>
      <div style={{ ...box(1030, 722, 400, 32), ...text(25, c.heading, 800) }}>NOTA:</div>
      <div
        style={{
          ...box(1030, 760, 440, 126),
          ...text(noteSize, c.body),
          lineHeight: noteSize < 18 ? 1.35 : 1.45,
          whiteSpace: "pre-wrap",
        }}
      >
        {note}
      </div>

      {/* Pie */}
      <div style={{ ...box(56, 906, 480, 64), ...text(43, c.strong), fontFamily: "Sacramento", whiteSpace: "nowrap", alignItems: "center" }}>
        <span>Haz que tus momentos brillen</span>
        <svg style={{ marginLeft: u(12) }} width={u(28)} height={u(28)} viewBox="0 0 24 24">
          <path
            d="M12 21C5 15.500 2 12 2 8a5.200 5.200 0 0 1 10-2 5.200 5.200 0 0 1 10 2c0 4-3 7.500-10 13Z"
            fill={d.theme === "rosa" ? "#f73fa0" : "#c94fe8"}
          />
        </svg>
      </div>
      {line(40, 971, 548, 1.5)}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={logoIcon}
        alt=""
        width={u(60)}
        height={u(60)}
        style={{ position: "absolute", left: u(632), top: u(912) }}
      />
      <div style={{ ...box(706, 914, 230, 32), ...text(24, BRAND_INK, 800), letterSpacing: u(0.5) }}>
        MARTEL ESTUDIO
      </div>
      <div style={{ ...box(707, 947, 230, 20), ...text(13, BRAND_INK, 600), letterSpacing: u(2.4) }}>
        IDEAS QUE ILUMINAN
      </div>
      <div style={{ ...box(956, 916, 538, 24), ...text(18, c.strong, 600), ...oneLine }}>
        {truncate(
          [folio(clean(s.quotePrefix), quote.id), clean(quote.clientName)].filter(Boolean).join(" · "),
          52,
        )}
      </div>
      <div style={{ ...box(956, 941, 538, 24), ...text(16, c.label), ...oneLine }}>
        {[
          clean(formatDate(quote.createdAt, s.locale)),
          quote.validUntil ? `Válida hasta ${clean(formatDate(quote.validUntil, s.locale))}` : "",
        ]
          .filter(Boolean)
          .join(" · ")}
      </div>
      {line(956, 971, 538, 1.5)}
    </div>
  );
}

const buf = (b64: string) => Buffer.from(b64, "base64");

export async function renderSheetPng(
  quote: Quote,
  items: QuoteItem[],
  s: Settings,
  design: SavedDesign | null,
  scale = 1.5,
): Promise<Uint8Array> {
  const res = new ImageResponse(buildSheet(quote, items, s, design, scale), {
    width: SHEET_W * scale,
    height: SHEET_H * scale,
    fonts: [
      { name: "Outfit", data: buf(fontData.outfit300), weight: 300, style: "normal" },
      { name: "Outfit", data: buf(fontData.outfit400), weight: 400, style: "normal" },
      { name: "Outfit", data: buf(fontData.outfit600), weight: 600, style: "normal" },
      { name: "Outfit", data: buf(fontData.outfit800), weight: 800, style: "normal" },
      { name: "Sacramento", data: buf(fontData.sacramento400), weight: 400, style: "normal" },
    ],
  });
  return new Uint8Array(await res.arrayBuffer());
}
