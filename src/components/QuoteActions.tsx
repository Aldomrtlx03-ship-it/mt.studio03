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
import type { Quote } from "@/db/schema";
import { Button, api, toast } from "@/components/ui";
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

export function QuoteActions({
  quote,
  sheetUrl,
  prefix,
  currency,
  locale,
  businessName,
}: {
  quote: Quote;
  sheetUrl: string;
  prefix: string;
  currency: string;
  locale: string;
  businessName: string;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState<string | null>(null);
  const code = folio(prefix, quote.id);
  const total = formatMoney(quote.total, currency, locale);
  const pdfPath = `/api/quotes/${quote.id}/pdf`;

  const origin = typeof window !== "undefined" ? window.location.origin : "";
  const pdfUrl = `${origin}${pdfPath}`;

  const shareText = [
    `Hola ${quote.clientName},`,
    `te comparto la cotización ${code} de ${businessName} por ${total}.`,
    quote.validUntil
      ? `Vigente hasta el ${formatDate(quote.validUntil, locale)}.`
      : null,
    `PDF: ${pdfUrl}`,
  ]
    .filter(Boolean)
    .join(" ");

  const markSent = async () => {
    if (quote.status !== "borrador") return;
    try {
      await api(`/api/quotes/${quote.id}`, {
        method: "PATCH",
        json: { status: "enviada" },
      });
      router.refresh();
    } catch {
      // silencioso
    }
  };

  const setStatus = async (status: QuoteStatus) => {
    if (status === quote.status) return;
    setBusy("status");
    try {
      await api(`/api/quotes/${quote.id}`, {
        method: "PATCH",
        json: { status },
      });
      toast(`Marcada como ${STATUS_META[status].label.toLowerCase()}`);
      router.refresh();
    } catch (err) {
      toast(err instanceof Error ? err.message : "Error", "error");
    } finally {
      setBusy(null);
    }
  };

  const shareFile = async (kind: "pdf" | "png") => {
    setBusy(kind);
    try {
      const res = await fetch(kind === "pdf" ? pdfPath : sheetUrl);
      if (!res.ok) throw new Error("No se pudo generar el archivo.");
      const blob = await res.blob();
      const filename = `${code}.${kind}`;
      const file = new File([blob], filename, {
        type: kind === "pdf" ? "application/pdf" : "image/png",
      });
      const nav = navigator as Navigator & {
        canShare?: (data: ShareData) => boolean;
      };
      if (nav.share && nav.canShare?.({ files: [file] })) {
        await nav.share({
          files: [file],
          title: `Cotización ${code}`,
          text: `Cotización ${code} de ${businessName} por ${total}`,
        });
        void markSent();
      } else {
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = filename;
        a.target = "_blank";
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 10000);
      }
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") return;
      toast(err instanceof Error ? err.message : "Error al compartir", "error");
    } finally {
      setBusy(null);
    }
  };

  const shareLink = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: `Cotización ${code}`,
          text: shareText,
        });
        void markSent();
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
    void markSent();
  };

  const duplicate = async () => {
    setBusy("dup");
    try {
      const res = await api<{ id: number }>(`/api/quotes/${quote.id}`, {
        method: "POST",
      });
      toast("Cotización duplicada");
      router.push(`/cotizaciones/${res.id}`);
      router.refresh();
    } catch (err) {
      toast(err instanceof Error ? err.message : "Error", "error");
      setBusy(null);
    }
  };

  const remove = async () => {
    if (!confirm(`¿Eliminar la cotización ${code}? Esta acción no se puede deshacer.`))
      return;
    setBusy("del");
    try {
      await api(`/api/quotes/${quote.id}`, { method: "DELETE" });
      toast("Cotización eliminada");
      router.push("/cotizaciones");
      router.refresh();
    } catch (err) {
      toast(err instanceof Error ? err.message : "Error", "error");
      setBusy(null);
    }
  };

  return (
    <div className="no-print space-y-3">
      {/* Acciones principales */}
      <div className="grid grid-cols-2 gap-2">
        <Button size="lg" onClick={() => shareFile("png")} loading={busy === "png"}>
          <ImageIcon className="h-5 w-5" /> Imagen
        </Button>
        <Button size="lg" onClick={() => shareFile("pdf")} loading={busy === "pdf"}>
          <Share className="h-5 w-5" /> PDF
        </Button>
        <Button size="lg" variant="success" onClick={whatsapp} className="col-span-2">
          <MessageCircle className="h-5 w-5" /> WhatsApp
        </Button>
      </div>

      <div className="grid grid-cols-4 gap-2">
        <Mini icon={<Link2 className="h-5 w-5" />} label="Enviar texto" onClick={shareLink} />
        <Mini
          icon={<FileDown className="h-5 w-5" />}
          label="Ver PDF"
          href={pdfPath}
        />
        <Mini
          icon={<Printer className="h-5 w-5" />}
          label="Imprimir"
          onClick={() => window.print()}
        />
        <Mini
          icon={<Copy className="h-5 w-5" />}
          label="Duplicar"
          onClick={duplicate}
          disabled={busy === "dup"}
        />
      </div>

      {/* Estatus */}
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

      <div className="flex gap-2">
        <Link
          href={`/cotizaciones/${quote.id}/editar`}
          className="press flex h-11 flex-1 items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white text-[15px] font-semibold text-slate-900"
        >
          <Pencil className="h-4 w-4" /> Editar
        </Link>
        <Button variant="danger" onClick={remove} loading={busy === "del"}>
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
  href,
  disabled,
}: {
  icon: React.ReactNode;
  label: string;
  onClick?: () => void;
  href?: string;
  disabled?: boolean;
}) {
  const className =
    "press flex flex-col items-center justify-center gap-1 rounded-2xl bg-white py-2.5 text-[11px] font-medium text-slate-700 shadow-sm disabled:opacity-50";
  if (href) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={className}>
        <span className="text-ios-blue">{icon}</span>
        {label}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} disabled={disabled} className={className}>
      <span className="text-ios-blue">{icon}</span>
      {label}
    </button>
  );
}
