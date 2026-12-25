"use client";

import { useState, type FormEvent } from "react";
import type { Settings } from "@/db/schema";
import { loadStore, saveStore, updateSettings } from "@/lib/store";
import { SyncStatusBadge } from "@/components/SyncStatusBadge";
import { Button, Field, Input, Select, Textarea, Toggle, toast } from "@/components/ui";

const CURRENCIES = [
  { code: "MXN", label: "MXN · Peso mexicano", locale: "es-MX" },
  { code: "USD", label: "USD · Dólar", locale: "en-US" },
  { code: "EUR", label: "EUR · Euro", locale: "es-ES" },
  { code: "COP", label: "COP · Peso colombiano", locale: "es-CO" },
  { code: "ARS", label: "ARS · Peso argentino", locale: "es-AR" },
  { code: "CLP", label: "CLP · Peso chileno", locale: "es-CL" },
  { code: "PEN", label: "PEN · Sol peruano", locale: "es-PE" },
  { code: "GTQ", label: "GTQ · Quetzal", locale: "es-GT" },
  { code: "DOP", label: "DOP · Peso dominicano", locale: "es-DO" },
  { code: "UYU", label: "UYU · Peso uruguayo", locale: "es-UY" },
];

export function SettingsForm({
  settings,
  onSaved,
}: {
  settings: Settings;
  onSaved?: () => void;
}) {
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    businessName: settings.businessName,
    ownerName: settings.ownerName ?? "",
    phone: settings.phone ?? "",
    email: settings.email ?? "",
    address: settings.address ?? "",
    website: settings.website ?? "",
    logoUrl: settings.logoUrl ?? "",
    currency: settings.currency,
    locale: settings.locale,
    taxRate: String(settings.taxRate),
    taxLabel: settings.taxLabel,
    applyTaxDefault: settings.applyTaxDefault,
    quotePrefix: settings.quotePrefix,
    validityDays: String(settings.validityDays),
    terms: settings.terms ?? "",
  });

  const set = <K extends keyof typeof form>(key: K, value: (typeof form)[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.businessName.trim()) {
      toast("Escribe el nombre de tu negocio.", "error");
      return;
    }
    setSaving(true);
    try {
      const data = loadStore();
      updateSettings(data, {
        businessName: form.businessName.trim(),
        ownerName: form.ownerName.trim() || null,
        phone: form.phone.trim() || null,
        email: form.email.trim() || null,
        address: form.address.trim() || null,
        website: form.website.trim() || null,
        logoUrl: form.logoUrl.trim() || null,
        currency: form.currency,
        locale: form.locale,
        taxRate: Math.min(Math.max(Number(form.taxRate || 0), 0), 100),
        taxLabel: form.taxLabel.trim() || "IVA",
        applyTaxDefault: form.applyTaxDefault,
        quotePrefix: (form.quotePrefix.trim() || "COT").toUpperCase(),
        validityDays: Math.min(Math.max(Math.round(Number(form.validityDays || 15)), 1), 365),
        terms: form.terms.trim() || null,
      });
      saveStore(data);
      toast("Ajustes guardados");
      onSaved?.();
    } catch {
      toast("No se pudieron guardar los ajustes.", "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-5">
      <Section title="Negocio">
        <Field label="Nombre del negocio *">
          <Input
            value={form.businessName}
            onChange={(e) => set("businessName", e.target.value)}
            required
          />
        </Field>
        <Field label="Tu nombre">
          <Input
            value={form.ownerName}
            onChange={(e) => set("ownerName", e.target.value)}
            placeholder="Aparece bajo el nombre del negocio"
          />
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Teléfono">
            <Input
              type="tel"
              inputMode="tel"
              value={form.phone}
              onChange={(e) => set("phone", e.target.value)}
            />
          </Field>
          <Field label="Correo">
            <Input
              type="email"
              inputMode="email"
              autoCapitalize="none"
              value={form.email}
              onChange={(e) => set("email", e.target.value)}
            />
          </Field>
        </div>
        <Field label="Sitio web / redes">
          <Input
            value={form.website}
            onChange={(e) => set("website", e.target.value)}
            placeholder="www.minegocio.com · @minegocio"
          />
        </Field>
        <Field label="Dirección">
          <Input value={form.address} onChange={(e) => set("address", e.target.value)} />
        </Field>
        <Field
          label="URL del logo"
          hint="Enlace a una imagen PNG o JPG. Aparece en la cotización y el PDF."
        >
          <div className="flex items-center gap-3">
            {form.logoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={form.logoUrl}
                alt=""
                className="h-11 w-11 shrink-0 rounded-xl border border-slate-200 bg-white object-contain"
              />
            ) : null}
            <Input
              type="url"
              value={form.logoUrl}
              onChange={(e) => set("logoUrl", e.target.value)}
              placeholder="https://…/logo.png"
            />
          </div>
        </Field>
      </Section>

      <Section title="Cotizaciones">
        <div className="grid grid-cols-2 gap-3">
          <Field label="Prefijo de folio">
            <Input
              value={form.quotePrefix}
              onChange={(e) => set("quotePrefix", e.target.value.toUpperCase())}
              maxLength={10}
              placeholder="COT"
            />
          </Field>
          <Field label="Vigencia (días)">
            <Input
              type="number"
              inputMode="numeric"
              min="1"
              max="365"
              value={form.validityDays}
              onChange={(e) => set("validityDays", e.target.value)}
            />
          </Field>
        </div>
        <Field label="Moneda">
          <Select
            value={form.currency}
            onChange={(e) => {
              const c = CURRENCIES.find((x) => x.code === e.target.value);
              set("currency", e.target.value);
              if (c) set("locale", c.locale);
            }}
          >
            {CURRENCIES.map((c) => (
              <option key={c.code} value={c.code}>
                {c.label}
              </option>
            ))}
          </Select>
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Nombre del impuesto">
            <Input
              value={form.taxLabel}
              onChange={(e) => set("taxLabel", e.target.value)}
              placeholder="IVA"
            />
          </Field>
          <Field label="Tasa (%)">
            <Input
              type="number"
              inputMode="decimal"
              min="0"
              max="100"
              step="0.01"
              value={form.taxRate}
              onChange={(e) => set("taxRate", e.target.value)}
            />
          </Field>
        </div>
        <Toggle
          checked={form.applyTaxDefault}
          onChange={(v) => set("applyTaxDefault", v)}
          label="Aplicar impuesto por defecto"
          description="Podrás cambiarlo en cada cotización"
        />
        <Field label="Términos y condiciones" hint="Se imprimen al pie de cada cotización.">
          <Textarea
            value={form.terms}
            onChange={(e) => set("terms", e.target.value)}
            className="min-h-[120px]"
          />
        </Field>
      </Section>

      <SyncStatusBadge />

      <Button type="submit" full size="lg" loading={saving}>
        Guardar ajustes
      </Button>

      <p className="pb-2 text-center text-xs text-slate-400">
        Cotizador · datos guardados en tu base de datos.
      </p>
    </form>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="mb-2 px-1 text-[13px] font-semibold uppercase tracking-wide text-slate-500">
        {title}
      </h2>
      <div className="space-y-3 rounded-2xl bg-white px-3.5 py-3.5 shadow-sm">{children}</div>
    </section>
  );
}
