"use client";

import { useRef, useState } from "react";
import { ImagePlus, Trash2 } from "lucide-react";
import { Button, Field, Input, Textarea, Toggle, toast } from "@/components/ui";
import {
  LIGHTING_BY_THEME,
  type QuoteDesign,
  type SheetTheme,
} from "@/lib/design";
import { cn } from "@/lib/utils";

const THEMES: Array<{ key: SheetTheme; label: string; swatch: string }> = [
  { key: "violeta", label: "Azul / violeta", swatch: "bg-indigo-700" },
  { key: "rosa", label: "Rosa", swatch: "bg-pink-600" },
];

const MAX_SIDE = 1400;

/** Reduce la foto en el teléfono para que pese poco en la base de datos. */
async function compressPhoto(file: File): Promise<string> {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const ratio = Math.min(1, MAX_SIDE / Math.max(img.naturalWidth, img.naturalHeight));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(img.naturalWidth * ratio));
    canvas.height = Math.max(1, Math.round(img.naturalHeight * ratio));
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("canvas");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL("image/jpeg", 0.85);
  } finally {
    URL.revokeObjectURL(url);
  }
}

export function DesignFields({
  design: d,
  onChange,
  photo,
  photoUnavailable,
  onPhoto,
}: {
  design: QuoteDesign;
  onChange: (design: QuoteDesign) => void;
  photo: string | null;
  /** Hay foto guardada, pero todavía no se puede mostrar */
  photoUnavailable: boolean;
  onPhoto: (photo: string | null) => void;
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [loading, setLoading] = useState(false);

  const set = <K extends keyof QuoteDesign>(key: K, value: QuoteDesign[K]) =>
    onChange({ ...d, [key]: value });

  const pickTheme = (theme: SheetTheme) => {
    const before = LIGHTING_BY_THEME[d.theme];
    const after = LIGHTING_BY_THEME[theme];
    // Solo ajusta la luz si sigue con el valor sugerido
    onChange({
      ...d,
      theme,
      lighting: d.lighting === before ? after : d.lighting,
      includes: d.includes.replace(`Neón ${before}`, `Neón ${after}`),
    });
  };

  const pickFile = async (file: File | undefined) => {
    if (!file) return;
    setLoading(true);
    try {
      onPhoto(await compressPhoto(file));
    } catch {
      toast("No se pudo leer la imagen. Prueba con JPG o PNG.", "error");
    } finally {
      setLoading(false);
    }
  };

  const input = (
    key: "title" | "subtitle" | "signText" | "width" | "height" | "typography" | "base" | "lighting" | "finish" | "installation" | "thickness" | "meters",
    label: string,
    placeholder?: string,
    numeric = false,
  ) => (
    <Field label={label}>
      <Input
        value={d[key]}
        onChange={(e) => set(key, e.target.value)}
        placeholder={placeholder}
        inputMode={numeric ? "decimal" : undefined}
        maxLength={numeric ? 12 : key === "subtitle" || key === "thickness" || key === "meters" ? 40 : 80}
      />
    </Field>
  );

  return (
    <section>
      <h2 className="mb-2 px-1 text-[13px] font-semibold uppercase tracking-wide text-slate-500">
        Diseño de la cotización
      </h2>
      <div className="space-y-3 rounded-2xl bg-white px-3.5 py-3 shadow-sm">
        <div className="grid grid-cols-2 gap-2">
          {THEMES.map((t) => (
            <button
              key={t.key}
              type="button"
              aria-pressed={d.theme === t.key}
              onClick={() => pickTheme(t.key)}
              className={cn(
                "flex h-11 items-center justify-center gap-2 rounded-xl border text-sm font-semibold",
                d.theme === t.key
                  ? "border-slate-900 text-slate-900"
                  : "border-slate-200 text-slate-500",
              )}
            >
              <span className={cn("h-4 w-4 rounded-full", t.swatch)} />
              {t.label}
            </button>
          ))}
        </div>

        <div>
          <span className="mb-1 block text-[13px] font-medium text-slate-600">
            Foto o render del diseño
          </span>
          {photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={photo}
              alt="Vista previa del diseño"
              className={cn(
                "mb-2 aspect-[675/620] w-full rounded-xl bg-slate-100",
                d.photoContain ? "object-contain" : "object-cover",
              )}
            />
          ) : null}
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              void pickFile(e.target.files?.[0]);
              e.target.value = "";
            }}
          />
          <div className="flex gap-2">
            <Button
              type="button"
              variant="secondary"
              full
              loading={loading}
              onClick={() => fileRef.current?.click()}
            >
              <ImagePlus className="h-4.5 w-4.5" /> {photo ? "Cambiar imagen" : "Subir imagen"}
            </Button>
            {photo || photoUnavailable ? (
              <Button type="button" variant="danger" onClick={() => onPhoto(null)} aria-label="Quitar imagen">
                <Trash2 className="h-4 w-4" />
              </Button>
            ) : null}
          </div>
          {photo ? (
            <div className="mt-2">
              <Toggle
                checked={d.photoContain}
                onChange={(v) => set("photoContain", v)}
                label="Mostrar foto completa"
                description="Actívalo si el recorte corta el letrero"
              />
            </div>
          ) : (
            <p className="mt-1 text-xs text-slate-500">
              {photoUnavailable
                ? "Esta cotización tiene una foto guardada. Se conserva aunque ahora no se vea aquí."
                : "Sin imagen se dibuja un neón simulado con el texto."}
            </p>
          )}
        </div>

        {input("title", "Título destacado", "Ej. FELIZ CUMPLEAÑOS")}
        {input("subtitle", "Tipo de trabajo", "Ej. LETRERO NEÓN LED")}

        <div className="border-t border-slate-100 pt-2">
          <Toggle
            checked={d.isSign}
            onChange={(v) => set("isSign", v)}
            label="Es un letrero neón"
            description="Apágalo para mostrar la lista de conceptos en su lugar"
          />
        </div>

        {d.isSign ? (
          <>
            {input("signText", "Texto del letrero", "Ej. Emily")}
            <div className="grid grid-cols-2 gap-3">
              {input("width", "Ancho (cm)", "60", true)}
              {input("height", "Alto (cm)", "20", true)}
              {input("typography", "Tipografía")}
              {input("lighting", "Iluminación")}
              {input("base", "Base")}
              {input("finish", "Acabado")}
              {input("thickness", "Grosor del neón", "Ej. 8 mm")}
              {input("meters", "Metros de neón", "Ej. 3.4 m")}
            </div>
            {input("installation", "Instalación")}
            <Field label="Incluye" hint="Un elemento por línea, máximo 5.">
              <Textarea
                value={d.includes}
                onChange={(e) => set("includes", e.target.value)}
                className="min-h-[120px]"
              />
            </Field>
          </>
        ) : null}
      </div>
    </section>
  );
}
