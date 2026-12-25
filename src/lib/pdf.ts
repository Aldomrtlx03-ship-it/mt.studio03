import {
  PDFDocument,
  StandardFonts,
  rgb,
  type PDFFont,
  type PDFPage,
  type PDFImage,
} from "pdf-lib";
import type { Quote, QuoteItem, Settings } from "@/db/schema";
import { sheetNeedsDetail } from "@/lib/design";
import {
  STATUS_META,
  folio,
  formatDate,
  formatMoney,
  formatNumber,
  isQuoteStatus,
} from "@/lib/utils";

const PAGE_W = 612;
const PAGE_H = 792;
const MARGIN = 46;
const BOTTOM = 60;

const C = {
  text: rgb(0.1, 0.12, 0.16),
  muted: rgb(0.42, 0.45, 0.5),
  line: rgb(0.85, 0.87, 0.9),
  fill: rgb(0.95, 0.96, 0.98),
  accent: rgb(0.05, 0.46, 0.93),
  white: rgb(1, 1, 1),
};

/** Elimina caracteres que la codificación WinAnsi de las fuentes estándar no soporta. */
function clean(text: string | null | undefined): string {
  if (!text) return "";
  return text
    .replace(/[\u202F\u2009\u200A\u2007]/g, " ")
    .replace(/\r\n/g, "\n")
    .replace(
      /[^\x20-\x7E\xA0-\xFF\u20AC\u2013\u2014\u2018\u2019\u201C\u201D\u2022\u2026\n]/g,
      "",
    );
}

function wrap(text: string, font: PDFFont, size: number, maxWidth: number) {
  const lines: string[] = [];
  for (const paragraph of clean(text).split("\n")) {
    const words = paragraph.split(/\s+/).filter(Boolean);
    if (words.length === 0) {
      lines.push("");
      continue;
    }
    let current = "";
    for (const word of words) {
      const candidate = current ? `${current} ${word}` : word;
      if (font.widthOfTextAtSize(candidate, size) <= maxWidth) {
        current = candidate;
      } else {
        if (current) lines.push(current);
        // Palabra más larga que la columna: cortar por caracteres
        if (font.widthOfTextAtSize(word, size) > maxWidth) {
          let chunk = "";
          for (const ch of word) {
            if (font.widthOfTextAtSize(chunk + ch, size) <= maxWidth) {
              chunk += ch;
            } else {
              lines.push(chunk);
              chunk = ch;
            }
          }
          current = chunk;
        } else {
          current = word;
        }
      }
    }
    if (current) lines.push(current);
  }
  return lines;
}

async function tryLoadLogo(
  doc: PDFDocument,
  url: string | null,
): Promise<PDFImage | null> {
  if (!url || !/^https?:\/\//i.test(url)) return null;
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4000);
    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(timer);
    if (!res.ok) return null;
    const type = res.headers.get("content-type") ?? "";
    const bytes = new Uint8Array(await res.arrayBuffer());
    if (type.includes("png") || url.toLowerCase().endsWith(".png")) {
      return await doc.embedPng(bytes);
    }
    if (/jpe?g/i.test(type) || /\.jpe?g$/i.test(url)) {
      return await doc.embedJpg(bytes);
    }
    return null;
  } catch {
    return null;
  }
}

export async function buildQuotePdf(
  quote: Quote,
  items: QuoteItem[],
  s: Settings,
  /** Lámina en JPEG; sin ella (p. ej. sin señal) el PDF solo lleva el detalle */
  sheetJpeg: Uint8Array | null,
): Promise<Uint8Array> {
  const doc = await PDFDocument.create();

  // ---------- Página 1: lámina ----------
  if (sheetJpeg) {
    const sheet = await doc.embedJpg(sheetJpeg);
    const sheetW = 792;
    const sheetH = (sheetW * sheet.height) / sheet.width;
    doc
      .addPage([sheetW, sheetH])
      .drawImage(sheet, { x: 0, y: 0, width: sheetW, height: sheetH });
  }
  doc.setTitle(`${folio(s.quotePrefix, quote.id)} - ${clean(s.businessName)}`);
  doc.setAuthor(clean(s.businessName));
  if (sheetJpeg && !sheetNeedsDetail(quote.notes, items.length, s.terms)) return doc.save();

  // ---------- Página 2 en adelante: detalle ----------
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  const logo =
    (await tryLoadLogo(doc, s.logoUrl)) ?? (await tryLoadLogo(doc, `${window.location.origin}/marca/logo-horizontal.png`));

  const money = (n: number) => clean(formatMoney(n, s.currency, s.locale));
  const title = `${folio(s.quotePrefix, quote.id)}`;

  let page: PDFPage = doc.addPage([PAGE_W, PAGE_H]);
  let y = PAGE_H - MARGIN;

  const text = (
    str: string,
    x: number,
    yy: number,
    size = 10,
    f: PDFFont = font,
    color = C.text,
  ) => {
    page.drawText(clean(str), { x, y: yy, size, font: f, color });
  };
  const textRight = (
    str: string,
    xRight: number,
    yy: number,
    size = 10,
    f: PDFFont = font,
    color = C.text,
  ) => {
    const w = f.widthOfTextAtSize(clean(str), size);
    page.drawText(clean(str), { x: xRight - w, y: yy, size, font: f, color });
  };
  const hr = (yy: number, color = C.line) => {
    page.drawLine({
      start: { x: MARGIN, y: yy },
      end: { x: PAGE_W - MARGIN, y: yy },
      thickness: 0.8,
      color,
    });
  };

  // ---------- Encabezado ----------
  let headerLeftX = MARGIN;
  if (logo) {
    const maxH = 44;
    const maxW = 110;
    const scale = Math.min(maxH / logo.height, maxW / logo.width, 1);
    const w = logo.width * scale;
    const h = logo.height * scale;
    page.drawImage(logo, { x: MARGIN, y: y - h, width: w, height: h });
    headerLeftX = MARGIN + w + 12;
  }
  text(s.businessName, headerLeftX, y - 14, 16, bold);
  let hy = y - 30;
  const contactLines = [
    s.ownerName,
    s.phone ? `Tel: ${s.phone}` : null,
    s.email,
    s.website,
    s.address,
  ].filter((v): v is string => Boolean(v));
  for (const line of contactLines) {
    text(line, headerLeftX, hy, 8.5, font, C.muted);
    hy -= 11;
  }

  // Bloque derecho
  textRight("COTIZACIÓN", PAGE_W - MARGIN, y - 14, 18, bold, C.accent);
  textRight(title, PAGE_W - MARGIN, y - 32, 12, bold);
  textRight(
    `Fecha: ${formatDate(quote.createdAt, s.locale)}`,
    PAGE_W - MARGIN,
    y - 46,
    9,
    font,
    C.muted,
  );
  if (quote.validUntil) {
    textRight(
      `Válida hasta: ${formatDate(quote.validUntil, s.locale)}`,
      PAGE_W - MARGIN,
      y - 58,
      9,
      font,
      C.muted,
    );
  }
  const statusLabel = isQuoteStatus(quote.status)
    ? STATUS_META[quote.status].label
    : quote.status;
  textRight(
    `Estatus: ${statusLabel}`,
    PAGE_W - MARGIN,
    y - (quote.validUntil ? 70 : 58),
    9,
    font,
    C.muted,
  );

  y = Math.min(hy, y - 84) - 6;
  hr(y);
  y -= 18;

  // ---------- Cliente ----------
  text("CLIENTE", MARGIN, y, 8, bold, C.muted);
  y -= 14;
  text(quote.clientName, MARGIN, y, 11, bold);
  y -= 13;
  const clientLines = [
    quote.clientCompany,
    quote.clientPhone ? `Tel: ${quote.clientPhone}` : null,
    quote.clientEmail,
  ].filter((v): v is string => Boolean(v));
  for (const line of clientLines) {
    text(line, MARGIN, y, 9, font, C.muted);
    y -= 11;
  }
  y -= 10;

  // ---------- Tabla ----------
  const colX = {
    idx: MARGIN,
    desc: MARGIN + 22,
    qty: PAGE_W - MARGIN - 230,
    unit: PAGE_W - MARGIN - 180,
    price: PAGE_W - MARGIN - 90,
    total: PAGE_W - MARGIN,
  };
  const descWidth = colX.qty - colX.desc - 10;

  const drawTableHeader = () => {
    page.drawRectangle({
      x: MARGIN,
      y: y - 6,
      width: PAGE_W - MARGIN * 2,
      height: 18,
      color: C.fill,
    });
    text("#", colX.idx + 2, y, 8, bold, C.muted);
    text("DESCRIPCIÓN", colX.desc, y, 8, bold, C.muted);
    textRight("CANT.", colX.qty + 30, y, 8, bold, C.muted);
    text("UNIDAD", colX.unit, y, 8, bold, C.muted);
    textRight("P. UNITARIO", colX.price + 10, y, 8, bold, C.muted);
    textRight("IMPORTE", colX.total, y, 8, bold, C.muted);
    y -= 22;
  };

  const newPage = () => {
    page = doc.addPage([PAGE_W, PAGE_H]);
    y = PAGE_H - MARGIN;
  };

  drawTableHeader();

  items.forEach((it, i) => {
    const nameLines = wrap(it.name, bold, 9.5, descWidth);
    const descLines = it.description
      ? wrap(it.description, font, 8.5, descWidth)
      : [];
    const rowHeight = nameLines.length * 12 + descLines.length * 10.5 + 8;

    if (y - rowHeight < BOTTOM + 20) {
      newPage();
      drawTableHeader();
    }

    const top = y;
    text(String(i + 1), colX.idx + 2, top, 9, font, C.muted);
    let ly = top;
    for (const line of nameLines) {
      text(line, colX.desc, ly, 9.5, bold);
      ly -= 12;
    }
    for (const line of descLines) {
      text(line, colX.desc, ly, 8.5, font, C.muted);
      ly -= 10.5;
    }
    textRight(formatNumber(it.quantity, s.locale), colX.qty + 30, top, 9.5);
    text(it.unit, colX.unit, top, 9, font, C.muted);
    textRight(money(it.unitPrice), colX.price + 10, top, 9.5);
    textRight(money(it.total), colX.total, top, 9.5, bold);

    y = top - rowHeight;
    hr(y + 4);
    y -= 6;
  });

  // ---------- Totales ----------
  const totalsNeeded = 90;
  if (y - totalsNeeded < BOTTOM) newPage();

  y -= 6;
  const labelX = PAGE_W - MARGIN - 170;
  const valueX = PAGE_W - MARGIN;
  const totalRow = (
    label: string,
    value: string,
    opts: { bold?: boolean; size?: number; color?: ReturnType<typeof rgb> } = {},
  ) => {
    const f = opts.bold ? bold : font;
    const size = opts.size ?? 10;
    text(label, labelX, y, size, f, opts.color ?? C.muted);
    textRight(value, valueX, y, size, f, opts.color ?? C.text);
    y -= size + 7;
  };
  totalRow("Subtotal", money(quote.subtotal));
  if (quote.discountAmount > 0) {
    const label =
      quote.discountType === "percent"
        ? `Descuento (${formatNumber(quote.discountValue, s.locale)}%)`
        : "Descuento";
    totalRow(label, `- ${money(quote.discountAmount)}`);
  }
  if (quote.applyTax) {
    totalRow(
      `${s.taxLabel} (${formatNumber(quote.taxRate, s.locale)}%)`,
      money(quote.taxAmount),
    );
  }
  page.drawLine({
    start: { x: labelX, y: y + 6 },
    end: { x: valueX, y: y + 6 },
    thickness: 1,
    color: C.text,
  });
  y -= 6;
  totalRow("TOTAL", money(quote.total), {
    bold: true,
    size: 13,
    color: C.text,
  });
  textRight(`Moneda: ${s.currency}`, valueX, y + 2, 8, font, C.muted);
  y -= 18;

  // ---------- Notas y términos ----------
  const paragraph = (heading: string, body: string) => {
    const lines = wrap(body, font, 8.5, PAGE_W - MARGIN * 2);
    const needed = 16 + lines.length * 11;
    if (y - needed < BOTTOM) newPage();
    text(heading, MARGIN, y, 8, bold, C.muted);
    y -= 13;
    for (const line of lines) {
      text(line, MARGIN, y, 8.5, font, C.text);
      y -= 11;
    }
    y -= 8;
  };
  if (quote.notes) paragraph("NOTAS", quote.notes);
  if (s.terms) paragraph("TÉRMINOS Y CONDICIONES", s.terms);

  // ---------- Pie de página ----------
  const sheetPages = sheetJpeg ? 1 : 0;
  const pages = doc.getPages().slice(sheetPages); // la lámina no lleva pie
  pages.forEach((p, idx) => {
    const footer = `${clean(s.businessName)}  ·  ${title}  ·  Página ${idx + 1 + sheetPages} de ${pages.length + sheetPages}`;
    const w = font.widthOfTextAtSize(footer, 8);
    p.drawText(footer, {
      x: (PAGE_W - w) / 2,
      y: 28,
      size: 8,
      font,
      color: C.muted,
    });
  });

  return doc.save();
}
