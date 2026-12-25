// Datos de la lámina de cotización. Compartido entre cliente y servidor.

export type SheetTheme = "violeta" | "rosa";

export interface QuoteDesign {
  /** true: ficha de letrero neón. false: lista los conceptos de la cotización. */
  isSign: boolean;
  theme: SheetTheme;
  title: string;
  subtitle: string;
  signText: string;
  width: string;
  height: string;
  typography: string;
  base: string;
  lighting: string;
  finish: string;
  installation: string;
  thickness: string;
  meters: string;
  /** Un elemento por línea */
  includes: string;
  /** true: muestra la foto completa; false: la recorta para llenar el recuadro */
  photoContain: boolean;
  /** Foto guardada aparte (ver lib/photos.ts) */
  photoId: string | null;
}

/** La nota de la lámina se corta aquí; completa va en el detalle del PDF. */
export const NOTE_LIMIT = 260;

/** true cuando la lámina no alcanza a mostrar todo y el PDF debe llevar el detalle. */
export function sheetNeedsDetail(notes: string | null, itemCount: number, terms: string | null) {
  return itemCount > 1 || Boolean(terms?.trim()) || (notes ?? "").trim().length > NOTE_LIMIT;
}

export const LIGHTING_BY_THEME: Record<SheetTheme, string> = {
  violeta: "LED blanco frío",
  rosa: "LED rosa",
};

export const DEFAULT_NOTE =
  "El precio es preliminar y puede variar según el diseño final, el consumo de neón y los materiales. No incluye envío ni instalación.";

export function newSignDesign(): QuoteDesign {
  return {
    isSign: true,
    theme: "violeta",
    title: "",
    subtitle: "LETRERO NEÓN LED",
    signText: "",
    width: "",
    height: "",
    typography: "Cursiva sencilla",
    base: "Acrílico transparente",
    lighting: LIGHTING_BY_THEME.violeta,
    finish: "Diseño continuo y limpio",
    installation: "No incluida",
    thickness: "",
    meters: "",
    includes: [
      "Neón LED blanco frío",
      "Base de acrílico transparente",
      "Fuente de poder y conexiones",
      "Armado y pruebas de iluminación",
    ].join("\n"),
    photoContain: false,
    photoId: null,
  };
}

/** Para cotizaciones guardadas antes de que existiera la lámina. */
export function emptyDesign(): QuoteDesign {
  return { ...newSignDesign(), isSign: false, subtitle: "" };
}

export function normalizeDesign(raw: unknown): QuoteDesign {
  const r = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const s = (key: string, max = 80) =>
    typeof r[key] === "string" ? (r[key] as string).trim().slice(0, max) : "";
  return {
    isSign: r.isSign === true,
    theme: r.theme === "rosa" ? "rosa" : "violeta",
    title: s("title"),
    subtitle: s("subtitle", 40),
    signText: s("signText"),
    width: s("width", 12),
    height: s("height", 12),
    typography: s("typography"),
    base: s("base"),
    lighting: s("lighting"),
    finish: s("finish"),
    installation: s("installation"),
    thickness: s("thickness", 40),
    meters: s("meters", 40),
    includes: s("includes", 600),
    photoContain: r.photoContain === true,
    photoId: isPhotoId(r.photoId) ? r.photoId : null,
  };
}

export function isPhotoId(value: unknown): value is string {
  return typeof value === "string" && /^[0-9a-f-]{36}$/.test(value);
}

const MAX_PHOTO_CHARS = 2_000_000;

export function isValidPhoto(value: unknown): value is string {
  return (
    typeof value === "string" &&
    value.length <= MAX_PHOTO_CHARS &&
    /^data:image\/(jpeg|png);base64,[A-Za-z0-9+/]+=*$/.test(value)
  );
}
