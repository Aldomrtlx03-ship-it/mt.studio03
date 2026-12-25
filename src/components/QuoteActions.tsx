"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Copy,
  FileDown,
  ImageIcon,
  Link2,
  MessageCircle,
  Pencil,
  Printer,
  Share,
  Trash2,
} from "lucide-react";
import type { Quote, QuoteItem, Settings } from "@/db/schema";
import { Button, toast } from "@/components/ui";
import {
  QUOTE_STATUSES,
  STATUS_META,
  cn,
  digitsOnly,
  folio,
  formatDate,
  formatMoney,
  type QuoteStatus,
} from "@/lib/utils";
import {
  loadStore,
  saveStore,
  setQuoteStatus,
  duplicateQuote,
  deleteQuote,
} from "@/lib/store";
import { buildQuotePdf } from "@/lib/pdf";
import { sheetToJpeg, type Sheet } from "@/lib/use-sheet";

export function QuoteActions({
  quote,
  items,
  settings: s,
  sheet,
  onChanged,
}: {
  quote: Quote;
  items: QuoteItem[];
  settings: Settings;
  /** undefined mientras se dibuja, null si no se pudo */
  sheet: Sheet | null | undefined;
  onChanged: () => void;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState<string | null>(null);
  const code = folio(s.quotePrefix, quote.id);
  const total = formatMoney(quote.total, s.currency, s.locale);

  const shareText = [
    `Hola ${quote.clientName},`,
    `te comparto la cotización ${code} de ${s.businessName} por ${total}.`,
    quote.validUntil
      ? `Vigente hasta el ${formatDate(quote.validUntil, s.locale)}.`
      : null,
    "Te envío la cotización adjunta.",
  ]
    .filter(Boolean)
    .join(" ");

  const markSentIfDraft = () => {
    if (quote.status !== "borrador") return;
    try {
      const data = loadStore();
      setQuoteStatus(data, quote.id, "enviada");
      saveStore(data);
      onChanged();
    } catch {
      /* ignore */
    }
  };

  const setStatus = (status: QuoteStatus) => {
    if (status === quote.status) return;
    setBusy("status");
    try {
      const data = loadStore();
      setQuoteStatus(data, quote.id, status);
      saveStore(data);
      toast(`Marcada como ${STATUS_META[status].label.toLowerCase()}`);
      onChanged();
    } catch (err) {
      toast(err instanceof Error ? err.message : "Error", "error");
    } finally {
      setBusy(null);
    }
  };

  const makePdfBlob = async () => {
    const bytes = await buildQuotePdf(quote, items, s, sheet ? await sheetToJpeg(sheet) : null);
    return new Blob([new Uint8Array(bytes)], { type: "application/pdf" });
  };

  const viewPdf = async () => {
    setBusy("view");
    try {
      const blob = await makePdfBlob();
      const url = URL.createObjectURL(blob);
      window.open(url, "_blank", "noopener");
      setTimeout(() => URL.revokeObjectURL(url), 60_000);
    } catch {
      toast("No se pudo generar el PDF.", "error");
    } finally {
      setBusy(null);
    }
  };

  const shareFile = async (kind: "pdf" | "png") => {
    setBusy(kind);
    try {
      const blob = kind === "png" && sheet ? sheet.blob : await makePdfBlob();
      const file = new File([blob], `${code}.${kind}`, {
        type: kind === "pdf" ? "application/pdf" : "image/png",
      });
      const nav = navigator as Navigator & { canShare?: (d: ShareData) => boolean };
      if (nav.share && nav.canShare?.({ files: [file] })) {
        await nav.share({
          files: [file],
          title: `Cotización ${code}`,
          text: `Cotización ${code} de ${s.businessName} por ${total}`,
        });
        markSentIfDraft();
      } else {
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = file.name;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 10_000);
        toast(kind === "pdf" ? "PDF descargado" : "Imagen descargada");
      }
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") return;
      toast("No se pudo compartir el archivo.", "error");
    } finally {
      setBusy(null);
    }
  };

  const shareLink = async () => {
    try {
      if (navigator.share) {
        await navigator.share({ title: `Cotización ${code}`, text: shareText });
        markSentIfDraft();
      } else {
        await navigator.clipboard.writeText(shareText);
        toast("Texto copiado al portapapeles");
      }
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") return;
      toast("No se pudo compartir", "error");
    }
  };

  const whatsapp = () => {
    const phone = digitsOnly(quote.clientPhone);
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(shareText)}`;
    window.open(url, "_blank", "noopener");
    markSentIfDraft();
  };

  const doDuplicate = () => {
    setBusy("dup");
    try {
      const data = loadStore();
      const copy = duplicateQuote(data, quote.id);
      if (!copy) throw new Error("No se encontró la cotización");
      saveStore(data);
      toast("Cotización duplicada");
      router.push(`/cotizaciones/ver?id=${copy.id}`);
    } catch (err) {
      toast(err instanceof Error ? err.message : "Error", "error");
      setBusy(null);
    }
  };

  const doRemove = () => {
    if (!confirm(`¿Eliminar la cotización ${code}? Esta acción no se puede deshacer.`))
      return;
    setBusy("del");
    try {
      const data = loadStore();
      deleteQuote(data, quote.id);
      saveStore(data);
      toast("Cotización eliminada");
      router.push("/cotizaciones");
    } catch (err) {
      toast(err instanceof Error ? err.message : "Error", "error");
      setBusy(null);
    }
  };

  return (
    <div className="no-print space-y-3">
      <div className="grid grid-cols-2 gap-2">
        <Button
          size="lg"
          onClick={() => shareFile("png")}
          loading={busy === "png"}
          disabled={!sheet}
        >
          <ImageIcon className="h-5 w-5" /> Imagen
        </Button>
        <Button
          size="lg"
          onClick={() => shareFile("pdf")}
          loading={busy === "pdf"}
          disabled={sheet === undefined}
        >
          <Share className="h-5 w-5" /> PDF
        </Button>
        <Button size="lg" variant="success" onClick={whatsapp} className="col-span-2">
          <MessageCircle className="h-5 w-5" /> WhatsApp
        </Button>
      </div>

      <div className="grid grid-cols-4 gap-2">
        <Mini icon={<Link2 className="h-5 w-5" />} label="Enviar texto" onClick={shareLink} />
        <Mini icon={<FileDown className="h-5 w-5" />} label="Ver PDF" onClick={viewPdf} disabled={sheet === undefined} />
        <Mini icon={<Printer className="h-5 w-5" />} label="Imprimir" onClick={() => window.print()} disabled={sheet === undefined} />
        <Mini icon={<Copy className="h-5 w-5" />} label="Duplicar" onClick={doDuplicate} disabled={busy === "dup"} />
      </div>

      <div className="rounded-2xl bg-white p-1.5 shadow-sm">
        <div className="grid grid-cols-4 gap-1">
          {QUOTE_STATUSES.map((st) => (
            <button
              key={st}
              type="button"
              disabled={busy === "status"}
              onClick={() => setStatus(st)}
              className={cn(
                "h-9 rounded-xl text-xs font-semibold transition",
                quote.status === st
                  ? st === "aceptada"
                    ? "bg-emerald-500 text-white"
                    : st === "rechazada"
                      ? "bg-rose-500 text-white"
                      : st === "enviada"
                        ? "bg-ios-blue text-white"
                        : "bg-slate-800 text-white"
                  : "text-slate-500",
              )}
            >
              {STATUS_META[st].label}
            </button>
          ))}
        </div>
      </div>

      <p className="px-1 text-[11px] leading-snug text-slate-400">
        Para compartir por WhatsApp, toca <b>Imagen</b> o <b>PDF</b> y elige WhatsApp. El botón verde solo envía el texto.
      </p>

      <div className="flex gap-2">
        <Link
          href={`/cotizaciones/editar?id=${quote.id}`}
          className="press flex h-11 flex-1 items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white text-[15px] font-semibold text-slate-900"
        >
          <Pencil className="h-4 w-4" /> Editar
        </Link>
        <Button variant="danger" onClick={doRemove} loading={busy === "del"}>
          <Trash2 className="h-4 w-4" /> Eliminar
        </Button>
      </div>
    </div>
  );
}

function Mini({
  icon,
  label,
  onClick,
  disabled,
}: {
  icon: React.ReactNode;
  label: string;
  onClick?: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="press flex flex-col items-center justify-center gap-1 rounded-2xl bg-white py-2.5 text-[11px] font-medium text-slate-700 shadow-sm disabled:opacity-50"
    >
      <span className="text-ios-blue">{icon}</span>
      {label}
    </button>
  );
}
