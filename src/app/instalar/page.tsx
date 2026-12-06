import type { Metadata } from "next";
import Link from "next/link";
import { Apple, Smartphone, Share, Plus, Download, Trash2 } from "lucide-react";
import { PageHeader } from "@/components/ui";

export const dynamic = "force-static";
export const metadata: Metadata = { title: "Instalar en tu teléfono" };

const iosSteps = [
  {
    title: "Abre la app en Safari",
    body: "En tu iPhone o iPad abre este enlace con Safari (no con Chrome ni con la vista previa de WhatsApp, porque ahí no aparece la opción de instalar).",
  },
  {
    title: "Toca el botón Compartir",
    body: "Es el ícono de un cuadrito con una flecha hacia arriba, en la barra inferior (iPhone) o superior (iPad).",
  },
  {
    title: "Elige “Agregar a pantalla de inicio”",
    body: "Baja en la lista de opciones hasta encontrarla. Si no la ves, desplázate hacia abajo o búscala escribiendo “agregar”.",
  },
  {
    title: "Confirma con “Agregar”",
    body: "Puedes cambiar el nombre antes de guardar. Se creará un ícono en tu pantalla de inicio.",
  },
  {
    title: "Ábrela como una app normal",
    body: "Se abre a pantalla completa, sin barra del navegador y conservando tu lugar. También aparecerá en la Biblioteca de Apps y en Buscar.",
  },
];

const androidSteps = [
  {
    title: "Abre la app en Chrome",
    body: "En tu teléfono Android entra al enlace usando Google Chrome.",
  },
  {
    title: "Menú ⋮ → “Instalar aplicación”",
    body: "Toca los tres puntos de la esquina superior derecha y elige “Instalar aplicación” o “Agregar a pantalla de inicio”.",
  },
  {
    title: "Confirma la instalación",
    body: "Acepta el diálogo y el ícono quedará en tu pantalla de inicio o en el cajón de aplicaciones.",
  },
];

const notes = [
  "Necesitas internet la primera vez y para guardar o consultar datos: la información vive en tu base de datos, no en el teléfono.",
  "Si borras los datos de Safari o usas “Borrar historial y datos”, los ajustes guardados en el navegador pueden perderse; la información del negocio sigue en el servidor.",
  "Para quitarla, mantén presionado el ícono y elige “Eliminar app” (iOS) o desinstálala como cualquier app (Android).",
  "El botón Compartir → Compartir PDF usa la hoja nativa de iOS: ahí puedes enviarlo por WhatsApp, Mail, Guardar en Archivos o imprimirlo.",
];

export default function InstallPage() {
  return (
    <main className="pb-nav">
      <PageHeader
        title="Instalar en tu teléfono"
        subtitle="Tarda menos de 30 segundos"
        back="/"
      />

      <div className="space-y-5 px-4 pt-4">
        {/* iPhone */}
        <section className="overflow-hidden rounded-3xl bg-white shadow-sm">
          <div className="flex items-center gap-2 border-b border-slate-100 px-4 py-3">
            <Apple className="h-5 w-5 text-slate-900" />
            <h2 className="text-base font-bold text-slate-900">
              iPhone / iPad (Safari)
            </h2>
          </div>
          <ol className="divide-y divide-slate-100">
            {iosSteps.map((step, i) => (
              <li key={step.title} className="flex gap-3 px-4 py-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ios-blue text-xs font-bold text-white">
                  {i + 1}
                </span>
                <div className="min-w-0">
                  <p className="text-[15px] font-semibold text-slate-900">
                    {step.title}
                  </p>
                  <p className="mt-0.5 text-[13px] leading-relaxed text-slate-600">
                    {step.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
          <div className="flex items-center gap-2 border-t border-slate-100 bg-blue-50/60 px-4 py-3 text-[13px] text-blue-900">
            <Share className="h-4 w-4 shrink-0" />
            <span>
              Atajo: también puedes tocar{" "}
              <b>Compartir → Deslizar → “Agregar a pantalla de inicio”</b> desde
              cualquier página de la app.
            </span>
          </div>
        </section>

        {/* Android */}
        <section className="overflow-hidden rounded-3xl bg-white shadow-sm">
          <div className="flex items-center gap-2 border-b border-slate-100 px-4 py-3">
            <Smartphone className="h-5 w-5 text-emerald-600" />
            <h2 className="text-base font-bold text-slate-900">
              Android (Chrome)
            </h2>
          </div>
          <ol className="divide-y divide-slate-100">
            {androidSteps.map((step, i) => (
              <li key={step.title} className="flex gap-3 px-4 py-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-xs font-bold text-white">
                  {i + 1}
                </span>
                <div className="min-w-0">
                  <p className="text-[15px] font-semibold text-slate-900">
                    {step.title}
                  </p>
                  <p className="mt-0.5 text-[13px] leading-relaxed text-slate-600">
                    {step.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Notas */}
        <section className="rounded-3xl bg-white p-4 shadow-sm">
          <div className="flex items-center gap-2">
            <Download className="h-5 w-5 text-ios-blue" />
            <h2 className="text-base font-bold text-slate-900">Buen saber</h2>
          </div>
          <ul className="mt-3 space-y-2.5">
            {notes.map((n) => (
              <li key={n} className="flex gap-2 text-[13px] leading-relaxed text-slate-600">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-300" />
                {n}
              </li>
            ))}
          </ul>
        </section>

        <div className="flex gap-2 pb-2">
          <Link
            href="/ajustes"
            className="press flex h-11 flex-1 items-center justify-center rounded-2xl border border-slate-200 bg-white text-[15px] font-semibold text-slate-900"
          >
            Configurar mi negocio
          </Link>
          <Link
            href="/cotizaciones/nueva"
            className="press flex h-11 flex-1 items-center justify-center gap-1.5 rounded-2xl bg-ios-blue text-[15px] font-semibold text-white"
          >
            <Plus className="h-4 w-4" /> Cotizar ahora
          </Link>
        </div>

        <p className="flex items-center justify-center gap-1.5 pb-2 text-center text-xs text-slate-400">
          <Trash2 className="h-3.5 w-3.5" /> Mantén presionado el ícono para
          eliminarla cuando quieras.
        </p>
      </div>
    </main>
  );
}
