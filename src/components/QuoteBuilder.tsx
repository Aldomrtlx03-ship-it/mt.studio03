"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Check,
  ChevronRight,
  Minus,
  PackageSearch,
  PenLine,
  Plus,
  Trash2,
  UserRound,
} from "lucide-react";
import type {
  Category,
  Client,
  Quote,
  QuoteItem,
  Settings,
} from "@/db/schema";
import {
  getProductsWithCategory,
  loadStore,
  saveStore,
  saveQuote as storeSaveQuote,
  type StoreData,
  type ProductWithCategory,
} from "@/lib/store";
import { emptyDesign, newSignDesign } from "@/lib/design";
import { getPhoto, savePhoto } from "@/lib/photos";
import { DesignFields } from "@/components/DesignFields";
import { addDays, toDateInputValue } from "@/lib/utils";
import {
  Button,
  Field,
  Input,
  SearchBar,
  Select,
  Sheet,
  Textarea,
  Toggle,
  toast,
} from "@/components/ui";
import { ProductThumb } from "@/components/CatalogClient";
import {
  UNITS,
  cn,
  computeTotals,
  folio,
  formatMoney,
  formatNumber,
  initials,
  lineTotal,
  newKey,
  toNumber,
  type DiscountType,
  type DraftItem,
} from "@/lib/utils";

interface ClientDraft {
  id: number | null;
  name: string;
  company: string;
  phone: string;
  email: string;
}

interface ItemForm {
  key: string;
  productId: number | null;
  name: string;
  description: string;
  unit: string;
  unitPrice: string;
  quantity: string;
  isNew: boolean;
}

const emptyClient: ClientDraft = {
  id: null,
  name: "",
  company: "",
  phone: "",
  email: "",
};

export function QuoteBuilder({
  data,
  initial,
  preselectedClient,
}: {
  data: StoreData;
  initial?: { quote: Quote; items: QuoteItem[] };
  preselectedClient?: Client | null;
}) {
  const router = useRouter();
  const { settings } = data;
  const products = getProductsWithCategory(data);
  const categories = [...data.categories].sort((a, b) => a.sortOrder - b.sortOrder || a.name.localeCompare(b.name, "es"));
  const clients = [...data.clients].sort((a, b) => a.name.localeCompare(b.name, "es"));
  const defaultValidUntil = toDateInputValue(addDays(new Date(), settings.validityDays));
  const money = (n: number) => formatMoney(n, settings.currency, settings.locale);

  // ---------- Estado principal ----------
  const [client, setClient] = useState<ClientDraft>(() => {
    if (initial) {
      return {
        id: initial.quote.clientId,
        name: initial.quote.clientName,
        company: initial.quote.clientCompany ?? "",
        phone: initial.quote.clientPhone ?? "",
        email: initial.quote.clientEmail ?? "",
      };
    }
    if (preselectedClient) {
      return {
        id: preselectedClient.id,
        name: preselectedClient.name,
        company: preselectedClient.company ?? "",
        phone: preselectedClient.phone ?? "",
        email: preselectedClient.email ?? "",
      };
    }
    return emptyClient;
  });
  const [saveClient, setSaveClient] = useState(true);
  const [items, setItems] = useState<DraftItem[]>(() =>
    initial
      ? initial.items.map((it) => ({
          key: newKey(),
          productId: it.productId,
          name: it.name,
          description: it.description ?? "",
          unit: it.unit,
          unitPrice: it.unitPrice,
          quantity: it.quantity,
        }))
      : [],
  );
  const [discountType, setDiscountType] = useState<DiscountType>(
    initial?.quote.discountType === "amount" ? "amount" : "percent",
  );
  const [discountValue, setDiscountValue] = useState(
    initial && initial.quote.discountValue > 0
      ? String(initial.quote.discountValue)
      : "",
  );
  const [applyTax, setApplyTax] = useState(
    initial ? initial.quote.applyTax : settings.applyTaxDefault,
  );
  const taxRate = initial ? initial.quote.taxRate : settings.taxRate;
  const [notes, setNotes] = useState(initial?.quote.notes ?? "");
  const [validUntil, setValidUntil] = useState(() => {
    if (initial?.quote.validUntil) {
      const d = new Date(initial.quote.validUntil);
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    }
    return initial ? "" : defaultValidUntil;
  });

  const [design, setDesign] = useState(
    () => initial?.quote.design ?? (initial ? emptyDesign() : newSignDesign()),
  );
  const [photo, setPhoto] = useState<string | null>(null);
  const [photoChanged, setPhotoChanged] = useState(false);
  const photoTouched = useRef(false);
  const savedPhotoId = initial?.quote.design?.photoId ?? null;
  useEffect(() => {
    if (!savedPhotoId) return;
    let active = true;
    getPhoto(savedPhotoId)
      .then((data) => {
        // Si ya eligió otra foto mientras cargaba, se respeta la nueva.
        if (active && !photoTouched.current) setPhoto(data);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [savedPhotoId]);

  // ---------- Estado de UI ----------
  const [clientSheet, setClientSheet] = useState(false);
  const [clientSearch, setClientSearch] = useState("");
  const [clientForm, setClientForm] = useState<ClientDraft>(emptyClient);
  const [picker, setPicker] = useState(false);
  const [pickerSearch, setPickerSearch] = useState("");
  const [pickerCat, setPickerCat] = useState<number | "all">("all");
  const [itemForm, setItemForm] = useState<ItemForm | null>(null);
  const [saving, setSaving] = useState(false);

  const totals = useMemo(
    () =>
      computeTotals(
        items,
        discountType,
        toNumber(discountValue, 0),
        applyTax,
        taxRate,
      ),
    [items, discountType, discountValue, applyTax, taxRate],
  );

  // ---------- Partidas ----------
  const qtyOf = (productId: number) =>
    items
      .filter((it) => it.productId === productId)
      .reduce((acc, it) => acc + it.quantity, 0);

  const addProduct = (p: ProductWithCategory) => {
    setItems((prev) => {
      const idx = prev.findIndex((it) => it.productId === p.id);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = { ...copy[idx], quantity: copy[idx].quantity + 1 };
        return copy;
      }
      return [
        ...prev,
        {
          key: newKey(),
          productId: p.id,
          name: p.name,
          description: p.description ?? "",
          unit: p.unit,
          unitPrice: p.price,
          quantity: 1,
        },
      ];
    });
  };

  const decProduct = (productId: number) => {
    setItems((prev) => {
      const idx = prev.findIndex((it) => it.productId === productId);
      if (idx < 0) return prev;
      const copy = [...prev];
      const q = copy[idx].quantity - 1;
      if (q <= 0) copy.splice(idx, 1);
      else copy[idx] = { ...copy[idx], quantity: q };
      return copy;
    });
  };

  const changeQty = (key: string, delta: number) => {
    setItems((prev) =>
      prev.map((it) =>
        it.key === key
          ? { ...it, quantity: Math.max(Math.round((it.quantity + delta) * 100) / 100, 0.01) }
          : it,
      ),
    );
  };

  const removeItem = (key: string) =>
    setItems((prev) => prev.filter((it) => it.key !== key));

  const openItemEdit = (it: DraftItem) =>
    setItemForm({
      key: it.key,
      productId: it.productId,
      name: it.name,
      description: it.description,
      unit: it.unit,
      unitPrice: String(it.unitPrice),
      quantity: String(it.quantity),
      isNew: false,
    });

  const openCustomItem = () =>
    setItemForm({
      key: newKey(),
      productId: null,
      name: "",
      description: "",
      unit: "pza",
      unitPrice: "",
      quantity: "1",
      isNew: true,
    });

  const saveItemForm = () => {
    if (!itemForm) return;
    if (!itemForm.name.trim()) {
      toast("Escribe el nombre del concepto.", "error");
      return;
    }
    const draft: DraftItem = {
      key: itemForm.key,
      productId: itemForm.productId,
      name: itemForm.name.trim(),
      description: itemForm.description.trim(),
      unit: itemForm.unit.trim() || "pza",
      unitPrice: Math.max(toNumber(itemForm.unitPrice, 0), 0),
      quantity: Math.max(toNumber(itemForm.quantity, 1), 0.01),
    };
    setItems((prev) =>
      itemForm.isNew
        ? [...prev, draft]
        : prev.map((it) => (it.key === draft.key ? draft : it)),
    );
    setItemForm(null);
  };

  // ---------- Cliente ----------
  const filteredClients = useMemo(() => {
    const term = clientSearch.trim().toLowerCase();
    if (!term) return clients;
    return clients.filter((c) =>
      [c.name, c.company, c.phone, c.email]
        .filter(Boolean)
        .some((v) => (v as string).toLowerCase().includes(term)),
    );
  }, [clients, clientSearch]);

  const pickClient = (c: Client) => {
    setClient({
      id: c.id,
      name: c.name,
      company: c.company ?? "",
      phone: c.phone ?? "",
      email: c.email ?? "",
    });
    setClientSheet(false);
  };

  const useQuickClient = () => {
    if (!clientForm.name.trim()) {
      toast("Escribe al menos el nombre.", "error");
      return;
    }
    setClient({ ...clientForm, id: null, name: clientForm.name.trim() });
    setClientSheet(false);
  };

  // ---------- Catálogo (picker) ----------
  const pickerProducts = useMemo(() => {
    const term = pickerSearch.trim().toLowerCase();
    return products.filter((p) => {
      if (!p.active) return false;
      if (pickerCat !== "all" && p.categoryId !== pickerCat) return false;
      if (!term) return true;
      return (
        p.name.toLowerCase().includes(term) ||
        (p.sku ?? "").toLowerCase().includes(term) ||
        (p.description ?? "").toLowerCase().includes(term)
      );
    });
  }, [products, pickerSearch, pickerCat]);

  // ---------- Guardar ----------
  const save = async () => {
    if (items.length === 0) {
      toast("Agrega al menos una partida.", "error");
      setPicker(true);
      return;
    }
    setSaving(true);
    try {
      let photoId = savedPhotoId;
      if (photoChanged) photoId = photo ? await savePhoto(photo) : null;
      const store = loadStore();
      const q = storeSaveQuote(
        store,
        {
          clientId: client.id,
          clientName: client.name.trim() || "Público general",
          clientCompany: client.company.trim() || null,
          clientPhone: client.phone.trim() || null,
          clientEmail: client.email.trim() || null,
          saveClient: client.id === null && saveClient && client.name.trim() !== "",
          status: (initial?.quote.status as any) ?? "borrador",
          discountType,
          discountValue: toNumber(discountValue, 0),
          applyTax,
          taxRate,
          notes: notes.trim() || null,
          validUntil: validUntil || null,
          design: { ...design, photoId },
          items: items.map((it) => ({
            productId: it.productId,
            name: it.name,
            description: it.description || null,
            unit: it.unit,
            unitPrice: it.unitPrice,
            quantity: it.quantity,
          })),
        },
        initial?.quote.id ?? null,
      );
      saveStore(store);
      toast(initial ? "Cotización actualizada" : "Cotización guardada");
      router.push(`/cotizaciones/ver?id=${q.id}`);
    } catch (err) {
      toast(err instanceof Error ? err.message : "No se pudo guardar", "error");
      setSaving(false);
    }
  };

  const title = initial
    ? `Editar ${folio(settings.quotePrefix, initial.quote.id)}`
    : "Nueva cotización";

  return (
    <main className="pb-bar">
      {/* Encabezado */}
      <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-ios-bg/85 backdrop-blur-xl safe-top">
        <div className="flex h-[3.25rem] items-center justify-between px-3">
          <Link
            href={initial ? `/cotizaciones/ver?id=${initial.quote.id}` : "/"}
            className="press px-1 text-[16px] text-ios-blue"
          >
            Cancelar
          </Link>
          <h1 className="text-[17px] font-semibold text-slate-900">{title}</h1>
          <span className="w-16" />
        </div>
      </header>

      <div className="space-y-4 px-4 pt-4">
        {/* Cliente */}
        <section>
          <SectionTitle>Cliente</SectionTitle>
          <button
            type="button"
            onClick={() => {
              setClientSearch("");
              setClientForm(emptyClient);
              setClientSheet(true);
            }}
            className="press flex w-full items-center gap-3 rounded-2xl bg-white px-3.5 py-3 text-left shadow-sm"
          >
            <div
              className={cn(
                "flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-bold",
                client.name
                  ? "bg-emerald-50 text-emerald-700"
                  : "bg-slate-100 text-slate-400",
              )}
            >
              {client.name ? initials(client.name) : <UserRound className="h-5 w-5" />}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[15px] font-semibold text-slate-900">
                {client.name || "Seleccionar cliente"}
              </p>
              <p className="truncate text-xs text-slate-500">
                {client.name
                  ? [client.company, client.phone, client.email]
                      .filter(Boolean)
                      .join(" · ") || (client.id ? "Cliente guardado" : "Cliente nuevo")
                  : "Opcional · se guarda como Público general"}
              </p>
            </div>
            <ChevronRight className="h-5 w-5 text-slate-300" />
          </button>
        </section>

        <DesignFields
          design={design}
          onChange={setDesign}
          photo={photo}
          photoUnavailable={!photoChanged && savedPhotoId !== null && photo === null}
          onPhoto={(p) => {
            setPhoto(p);
            setPhotoChanged(true);
            photoTouched.current = true;
          }}
        />

        {/* Partidas */}
        <section>
          <div className="mb-2 flex items-center justify-between px-1">
            <h2 className="text-[13px] font-semibold uppercase tracking-wide text-slate-500">
              Partidas ({items.length})
            </h2>
          </div>

          {items.length > 0 ? (
            <ul className="mb-3 divide-y divide-slate-100 overflow-hidden rounded-2xl bg-white shadow-sm">
              {items.map((it) => (
                <li key={it.key} className="px-3.5 py-3">
                  <div className="flex items-start gap-3">
                    <button
                      type="button"
                      onClick={() => openItemEdit(it)}
                      className="min-w-0 flex-1 text-left"
                    >
                      <p className="text-[15px] font-semibold leading-snug text-slate-900">
                        {it.name}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {money(it.unitPrice)} / {it.unit}
                        {it.description ? ` · ${it.description}` : ""}
                      </p>
                    </button>
                    <div className="text-right">
                      <p className="text-[15px] font-bold text-slate-900">
                        {money(lineTotal(it))}
                      </p>
                    </div>
                  </div>
                  <div className="mt-2 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => removeItem(it.key)}
                      className="flex h-9 w-9 items-center justify-center rounded-full text-rose-500"
                      aria-label="Quitar partida"
                    >
                      <Trash2 className="h-4.5 w-4.5" />
                    </button>
                    <Stepper
                      value={it.quantity}
                      locale={settings.locale}
                      onDec={() =>
                        it.quantity <= 1 ? removeItem(it.key) : changeQty(it.key, -1)
                      }
                      onInc={() => changeQty(it.key, 1)}
                      onTap={() => openItemEdit(it)}
                    />
                  </div>
                </li>
              ))}
            </ul>
          ) : null}

          <div className="grid grid-cols-2 gap-2">
            <Button
              type="button"
              onClick={() => {
                setPickerSearch("");
                setPicker(true);
              }}
              variant="primary"
            >
              <PackageSearch className="h-4.5 w-4.5" /> Del catálogo
            </Button>
            <Button type="button" variant="secondary" onClick={openCustomItem}>
              <PenLine className="h-4.5 w-4.5" /> Concepto libre
            </Button>
          </div>
        </section>

        {/* Ajustes */}
        <section>
          <SectionTitle>Descuento e impuestos</SectionTitle>
          <div className="space-y-3 rounded-2xl bg-white px-3.5 py-3 shadow-sm">
            <div>
              <span className="mb-1 block text-[13px] font-medium text-slate-600">
                Descuento
              </span>
              <div className="flex gap-2">
                <div className="flex shrink-0 rounded-xl bg-slate-100 p-1">
                  {(["percent", "amount"] as DiscountType[]).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setDiscountType(t)}
                      className={cn(
                        "h-9 rounded-lg px-3.5 text-sm font-semibold",
                        discountType === t
                          ? "bg-white text-slate-900 shadow-sm"
                          : "text-slate-500",
                      )}
                    >
                      {t === "percent" ? "%" : "$"}
                    </button>
                  ))}
                </div>
                <Input
                  type="number"
                  inputMode="decimal"
                  min="0"
                  step="0.01"
                  value={discountValue}
                  onChange={(e) => setDiscountValue(e.target.value)}
                  placeholder={discountType === "percent" ? "0 %" : "0.00"}
                />
              </div>
            </div>
            <div className="border-t border-slate-100 pt-2">
              <Toggle
                checked={applyTax}
                onChange={setApplyTax}
                label={`Aplicar ${settings.taxLabel} (${formatNumber(taxRate, settings.locale)}%)`}
                description="Se calcula sobre el subtotal con descuento"
              />
            </div>
          </div>
        </section>

        <section>
          <SectionTitle>Vigencia y notas</SectionTitle>
          <div className="space-y-3 rounded-2xl bg-white px-3.5 py-3 shadow-sm">
            <Field label="Válida hasta">
              <Input
                type="date"
                value={validUntil}
                onChange={(e) => setValidUntil(e.target.value)}
              />
            </Field>
            <Field label="Notas para el cliente">
              <Textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Si lo dejas vacío se imprime la nota de precio preliminar"
              />
            </Field>
          </div>
        </section>

        {/* Resumen */}
        <section className="rounded-2xl bg-white px-4 py-3 shadow-sm">
          <Row label="Subtotal" value={money(totals.subtotal)} />
          {totals.discountAmount > 0 ? (
            <Row
              label={
                discountType === "percent"
                  ? `Descuento (${formatNumber(toNumber(discountValue), settings.locale)}%)`
                  : "Descuento"
              }
              value={`- ${money(totals.discountAmount)}`}
              tone="green"
            />
          ) : null}
          {applyTax ? (
            <Row
              label={`${settings.taxLabel} (${formatNumber(taxRate, settings.locale)}%)`}
              value={money(totals.taxAmount)}
            />
          ) : null}
          <div className="mt-2 flex items-center justify-between border-t border-slate-100 pt-2">
            <span className="text-base font-bold text-slate-900">Total</span>
            <span className="text-xl font-bold text-slate-900">
              {money(totals.total)}
            </span>
          </div>
        </section>
      </div>

      {/* Barra inferior */}
      <div className="fixed inset-x-0 bottom-0 z-40 mx-auto w-full max-w-lg border-t border-slate-200/80 bg-white/95 px-4 pt-3 pb-3 backdrop-blur-xl safe-bottom">
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="text-xs text-slate-500">
              {items.length} partida{items.length === 1 ? "" : "s"} · Total
            </p>
            <p className="truncate text-xl font-bold text-slate-900">
              {money(totals.total)}
            </p>
          </div>
          <Button size="lg" onClick={save} loading={saving} className="min-w-[9.5rem]">
            <Check className="h-5 w-5" />
            {initial ? "Guardar cambios" : "Guardar"}
          </Button>
        </div>
      </div>

      {/* ---------- Hoja: cliente ---------- */}
      <Sheet
        open={clientSheet}
        onClose={() => setClientSheet(false)}
        title="Cliente"
        tall
      >
        <div className="space-y-4 pt-1">
          <SearchBar
            value={clientSearch}
            onChange={setClientSearch}
            placeholder="Buscar en mis clientes"
          />
          {client.name ? (
            <button
              type="button"
              onClick={() => {
                setClient(emptyClient);
                setClientSheet(false);
              }}
              className="text-sm font-medium text-rose-500"
            >
              Quitar cliente seleccionado
            </button>
          ) : null}
          {filteredClients.length > 0 ? (
            <ul className="divide-y divide-slate-100 overflow-hidden rounded-2xl bg-white">
              {filteredClients.map((c) => (
                <li key={c.id}>
                  <button
                    type="button"
                    onClick={() => pickClient(c)}
                    className="flex w-full items-center gap-3 px-3.5 py-2.5 text-left active:bg-slate-50"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-xs font-bold text-emerald-700">
                      {initials(c.name)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[15px] font-medium text-slate-900">
                        {c.name}
                      </p>
                      <p className="truncate text-xs text-slate-500">
                        {[c.company, c.phone].filter(Boolean).join(" · ")}
                      </p>
                    </div>
                    {client.id === c.id ? (
                      <Check className="h-5 w-5 text-ios-blue" />
                    ) : null}
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-1 text-sm text-slate-500">
              {clients.length === 0
                ? "Aún no tienes clientes guardados."
                : "Sin coincidencias."}
            </p>
          )}

          <div>
            <SectionTitle>Cliente nuevo (rápido)</SectionTitle>
            <div className="space-y-3 rounded-2xl bg-white px-3.5 py-3">
              <Field label="Nombre *">
                <Input
                  value={clientForm.name}
                  onChange={(e) =>
                    setClientForm({ ...clientForm, name: e.target.value })
                  }
                  placeholder="Nombre del cliente"
                />
              </Field>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Teléfono">
                  <Input
                    type="tel"
                    inputMode="tel"
                    value={clientForm.phone}
                    onChange={(e) =>
                      setClientForm({ ...clientForm, phone: e.target.value })
                    }
                    placeholder="Opcional"
                  />
                </Field>
                <Field label="Empresa">
                  <Input
                    value={clientForm.company}
                    onChange={(e) =>
                      setClientForm({ ...clientForm, company: e.target.value })
                    }
                    placeholder="Opcional"
                  />
                </Field>
              </div>
              <Field label="Correo">
                <Input
                  type="email"
                  inputMode="email"
                  autoCapitalize="none"
                  value={clientForm.email}
                  onChange={(e) =>
                    setClientForm({ ...clientForm, email: e.target.value })
                  }
                  placeholder="Opcional"
                />
              </Field>
              <Toggle
                checked={saveClient}
                onChange={setSaveClient}
                label="Guardar en mis clientes"
              />
              <Button type="button" full onClick={useQuickClient}>
                Usar este cliente
              </Button>
            </div>
          </div>
        </div>
      </Sheet>

      {/* ---------- Hoja: catálogo ---------- */}
      <Sheet
        open={picker}
        onClose={() => setPicker(false)}
        title="Agregar del catálogo"
        tall
        footer={
          <Button full size="lg" onClick={() => setPicker(false)}>
            Listo · {items.length} partida{items.length === 1 ? "" : "s"} ·{" "}
            {money(totals.total)}
          </Button>
        }
      >
        <div className="space-y-3 pt-1">
          <SearchBar
            value={pickerSearch}
            onChange={setPickerSearch}
            placeholder="Buscar producto o servicio"
          />
          {categories.length > 0 ? (
            <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
              <PickerChip
                active={pickerCat === "all"}
                onClick={() => setPickerCat("all")}
              >
                Todos
              </PickerChip>
              {categories.map((c) => (
                <PickerChip
                  key={c.id}
                  active={pickerCat === c.id}
                  onClick={() => setPickerCat(c.id)}
                >
                  {c.name}
                </PickerChip>
              ))}
            </div>
          ) : null}

          {pickerProducts.length === 0 ? (
            <div className="rounded-2xl bg-white px-4 py-8 text-center text-sm text-slate-500">
              {products.length === 0 ? (
                <>
                  Tu catálogo está vacío.{" "}
                  <Link href="/catalogo?nuevo=1" className="font-semibold text-ios-blue">
                    Agrega productos
                  </Link>{" "}
                  o usa un concepto libre.
                </>
              ) : (
                "Sin resultados."
              )}
            </div>
          ) : (
            <ul className="divide-y divide-slate-100 overflow-hidden rounded-2xl bg-white">
              {pickerProducts.map((p) => {
                const q = qtyOf(p.id);
                return (
                  <li key={p.id} className="flex items-center gap-3 px-3.5 py-2.5">
                    <ProductThumb product={p} size="sm" />
                    <button
                      type="button"
                      onClick={() => addProduct(p)}
                      className="min-w-0 flex-1 text-left"
                    >
                      <p className="truncate text-[15px] font-medium text-slate-900">
                        {p.name}
                      </p>
                      <p className="truncate text-xs text-slate-500">
                        {money(p.price)} / {p.unit}
                        {p.categoryName ? ` · ${p.categoryName}` : ""}
                      </p>
                    </button>
                    {q > 0 ? (
                      <Stepper
                        value={q}
                        locale={settings.locale}
                        onDec={() => decProduct(p.id)}
                        onInc={() => addProduct(p)}
                        compact
                      />
                    ) : (
                      <button
                        type="button"
                        onClick={() => addProduct(p)}
                        className="press flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-50 text-ios-blue"
                        aria-label={`Agregar ${p.name}`}
                      >
                        <Plus className="h-5 w-5" strokeWidth={2.5} />
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </Sheet>

      {/* ---------- Hoja: editar / concepto libre ---------- */}
      <Sheet
        open={itemForm !== null}
        onClose={() => setItemForm(null)}
        title={itemForm?.isNew ? "Concepto libre" : "Editar partida"}
        footer={
          <div className="flex gap-2">
            {itemForm && !itemForm.isNew ? (
              <Button
                type="button"
                variant="danger"
                onClick={() => {
                  removeItem(itemForm.key);
                  setItemForm(null);
                }}
                aria-label="Quitar"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            ) : null}
            <Button type="button" full onClick={saveItemForm}>
              {itemForm?.isNew ? "Agregar partida" : "Aplicar cambios"}
            </Button>
          </div>
        }
      >
        {itemForm ? (
          <div className="space-y-3 pt-1">
            <Field label="Concepto *">
              <Input
                value={itemForm.name}
                onChange={(e) => setItemForm({ ...itemForm, name: e.target.value })}
                placeholder="Ej. Flete, mano de obra extra…"
                autoFocus={itemForm.isNew}
              />
            </Field>
            <div className="grid grid-cols-3 gap-3">
              <Field label="Precio unit." className="col-span-1">
                <Input
                  type="number"
                  inputMode="decimal"
                  min="0"
                  step="0.01"
                  value={itemForm.unitPrice}
                  onChange={(e) =>
                    setItemForm({ ...itemForm, unitPrice: e.target.value })
                  }
                  placeholder="0.00"
                />
              </Field>
              <Field label="Cantidad">
                <Input
                  type="number"
                  inputMode="decimal"
                  min="0.01"
                  step="0.01"
                  value={itemForm.quantity}
                  onChange={(e) =>
                    setItemForm({ ...itemForm, quantity: e.target.value })
                  }
                />
              </Field>
              <Field label="Unidad">
                <Select
                  value={UNITS.includes(itemForm.unit) ? itemForm.unit : "__custom"}
                  onChange={(e) =>
                    setItemForm({
                      ...itemForm,
                      unit: e.target.value === "__custom" ? "" : e.target.value,
                    })
                  }
                >
                  {UNITS.map((u) => (
                    <option key={u} value={u}>
                      {u}
                    </option>
                  ))}
                  <option value="__custom">Otra…</option>
                </Select>
              </Field>
            </div>
            {!UNITS.includes(itemForm.unit) ? (
              <Field label="Unidad personalizada">
                <Input
                  value={itemForm.unit}
                  onChange={(e) => setItemForm({ ...itemForm, unit: e.target.value })}
                  placeholder="Ej. caja, rollo"
                />
              </Field>
            ) : null}
            <Field label="Descripción">
              <Textarea
                value={itemForm.description}
                onChange={(e) =>
                  setItemForm({ ...itemForm, description: e.target.value })
                }
                placeholder="Detalle opcional que verá el cliente"
              />
            </Field>
            <div className="flex items-center justify-between rounded-xl bg-white px-3.5 py-2.5">
              <span className="text-sm text-slate-500">Importe</span>
              <span className="text-base font-bold text-slate-900">
                {money(
                  lineTotal({
                    unitPrice: toNumber(itemForm.unitPrice),
                    quantity: toNumber(itemForm.quantity),
                  }),
                )}
              </span>
            </div>
          </div>
        ) : null}
      </Sheet>
    </main>
  );
}

/* ---------- Piezas auxiliares ---------- */

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-2 px-1 text-[13px] font-semibold uppercase tracking-wide text-slate-500">
      {children}
    </h2>
  );
}

function Row({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone?: "green";
}) {
  return (
    <div className="flex items-center justify-between py-1 text-sm">
      <span className="text-slate-500">{label}</span>
      <span
        className={cn(
          "font-semibold",
          tone === "green" ? "text-emerald-600" : "text-slate-900",
        )}
      >
        {value}
      </span>
    </div>
  );
}

function Stepper({
  value,
  locale,
  onDec,
  onInc,
  onTap,
  compact,
}: {
  value: number;
  locale: string;
  onDec: () => void;
  onInc: () => void;
  onTap?: () => void;
  compact?: boolean;
}) {
  const btn = cn(
    "flex items-center justify-center rounded-full bg-white text-slate-700 shadow-sm",
    compact ? "h-8 w-8" : "h-9 w-9",
  );
  return (
    <div className="flex shrink-0 items-center gap-1 rounded-full bg-slate-100 p-1">
      <button type="button" onClick={onDec} className={btn} aria-label="Menos">
        <Minus className="h-4 w-4" />
      </button>
      <button
        type="button"
        onClick={onTap}
        className={cn(
          "min-w-[2.25rem] text-center text-[15px] font-semibold tabular-nums text-slate-900",
          !onTap && "pointer-events-none",
        )}
      >
        {formatNumber(value, locale)}
      </button>
      <button type="button" onClick={onInc} className={btn} aria-label="Más">
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}

function PickerChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "shrink-0 rounded-full px-3.5 py-1.5 text-sm font-medium",
        active ? "bg-slate-900 text-white" : "bg-white text-slate-600",
      )}
    >
      {children}
    </button>
  );
}
