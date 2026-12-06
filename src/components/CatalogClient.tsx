"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Package, Plus, Tags, Trash2 } from "lucide-react";
import type { Category } from "@/db/schema";
import type { ProductWithCategory } from "@/lib/data";
import {
  Button,
  EmptyState,
  Field,
  Input,
  PageHeader,
  SearchBar,
  Select,
  Sheet,
  Textarea,
  Toggle,
  api,
  toast,
} from "@/components/ui";
import { UNITS, cn, formatMoney, initials } from "@/lib/utils";

type SheetState =
  | { mode: "create" }
  | { mode: "edit"; product: ProductWithCategory }
  | null;

interface FormState {
  name: string;
  price: string;
  unit: string;
  categoryId: string;
  sku: string;
  description: string;
  imageUrl: string;
  active: boolean;
}

const emptyForm: FormState = {
  name: "",
  price: "",
  unit: "pza",
  categoryId: "",
  sku: "",
  description: "",
  imageUrl: "",
  active: true,
};

export function CatalogClient({
  products,
  categories,
  currency,
  locale,
  openNew,
}: {
  products: ProductWithCategory[];
  categories: Category[];
  currency: string;
  locale: string;
  openNew: boolean;
}) {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<number | "all" | "inactive">("all");
  const [sheet, setSheet] = useState<SheetState>(null);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [saving, setSaving] = useState(false);
  const [catSheet, setCatSheet] = useState(false);
  const [newCat, setNewCat] = useState("");
  const [catBusy, setCatBusy] = useState(false);

  useEffect(() => {
    if (openNew) {
      setForm(emptyForm);
      setSheet({ mode: "create" });
    }
  }, [openNew]);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return products.filter((p) => {
      if (category === "inactive") {
        if (p.active) return false;
      } else if (!p.active) {
        return false;
      } else if (category !== "all" && p.categoryId !== category) {
        return false;
      }
      if (!term) return true;
      return (
        p.name.toLowerCase().includes(term) ||
        (p.sku ?? "").toLowerCase().includes(term) ||
        (p.description ?? "").toLowerCase().includes(term) ||
        (p.categoryName ?? "").toLowerCase().includes(term)
      );
    });
  }, [products, search, category]);

  const inactiveCount = products.filter((p) => !p.active).length;

  const openCreate = () => {
    setForm(emptyForm);
    setSheet({ mode: "create" });
  };

  const openEdit = (p: ProductWithCategory) => {
    setForm({
      name: p.name,
      price: String(p.price),
      unit: p.unit,
      categoryId: p.categoryId ? String(p.categoryId) : "",
      sku: p.sku ?? "",
      description: p.description ?? "",
      imageUrl: p.imageUrl ?? "",
      active: p.active,
    });
    setSheet({ mode: "edit", product: p });
  };

  const closeSheet = () => {
    setSheet(null);
    if (openNew) router.replace("/catalogo");
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!sheet) return;
    if (!form.name.trim()) {
      toast("Escribe el nombre del producto.", "error");
      return;
    }
    setSaving(true);
    try {
      const payload = {
        ...form,
        price: Number(form.price || 0),
        categoryId: form.categoryId ? Number(form.categoryId) : null,
      };
      if (sheet.mode === "create") {
        await api("/api/products", { method: "POST", json: payload });
        toast("Producto agregado");
      } else {
        await api(`/api/products/${sheet.product.id}`, {
          method: "PUT",
          json: payload,
        });
        toast("Producto actualizado");
      }
      closeSheet();
      router.refresh();
    } catch (err) {
      toast(err instanceof Error ? err.message : "Error", "error");
    } finally {
      setSaving(false);
    }
  };

  const remove = async () => {
    if (!sheet || sheet.mode !== "edit") return;
    if (!confirm(`¿Eliminar "${sheet.product.name}" del catálogo?`)) return;
    setSaving(true);
    try {
      await api(`/api/products/${sheet.product.id}`, { method: "DELETE" });
      toast("Producto eliminado");
      closeSheet();
      router.refresh();
    } catch (err) {
      toast(err instanceof Error ? err.message : "Error", "error");
    } finally {
      setSaving(false);
    }
  };

  const addCategory = async () => {
    const name = newCat.trim();
    if (!name) return;
    setCatBusy(true);
    try {
      const created = await api<Category>("/api/categories", {
        method: "POST",
        json: { name },
      });
      setNewCat("");
      toast("Categoría creada");
      // Si estamos en el formulario, seleccionarla automáticamente
      if (sheet) setForm((f) => ({ ...f, categoryId: String(created.id) }));
      router.refresh();
    } catch (err) {
      toast(err instanceof Error ? err.message : "Error", "error");
    } finally {
      setCatBusy(false);
    }
  };

  const removeCategory = async (c: Category) => {
    if (
      !confirm(
        `¿Eliminar la categoría "${c.name}"? Los productos se quedarán sin categoría.`,
      )
    )
      return;
    setCatBusy(true);
    try {
      await api(`/api/categories/${c.id}`, { method: "DELETE" });
      if (category === c.id) setCategory("all");
      router.refresh();
    } catch (err) {
      toast(err instanceof Error ? err.message : "Error", "error");
    } finally {
      setCatBusy(false);
    }
  };

  return (
    <main className="pb-nav">
      <PageHeader
        title="Catálogo"
        subtitle={`${products.filter((p) => p.active).length} productos activos`}
        right={
          <>
            <button
              type="button"
              onClick={() => setCatSheet(true)}
              className="press flex h-10 w-10 items-center justify-center rounded-full text-ios-blue"
              aria-label="Categorías"
            >
              <Tags className="h-5.5 w-5.5" />
            </button>
            <button
              type="button"
              onClick={openCreate}
              className="press flex h-10 w-10 items-center justify-center rounded-full text-ios-blue"
              aria-label="Agregar producto"
            >
              <Plus className="h-7 w-7" />
            </button>
          </>
        }
      />

      <div className="space-y-3 px-4 pt-3">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Buscar por nombre, SKU o categoría"
        />

        <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
          <Chip active={category === "all"} onClick={() => setCategory("all")}>
            Todos
          </Chip>
          {categories.map((c) => (
            <Chip
              key={c.id}
              active={category === c.id}
              onClick={() => setCategory(c.id)}
            >
              {c.name}
            </Chip>
          ))}
          {inactiveCount > 0 ? (
            <Chip
              active={category === "inactive"}
              onClick={() => setCategory("inactive")}
            >
              Inactivos ({inactiveCount})
            </Chip>
          ) : null}
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            icon={<Package className="h-7 w-7" />}
            title={
              products.length === 0
                ? "Tu catálogo está vacío"
                : "Sin resultados"
            }
            description={
              products.length === 0
                ? "Agrega tus productos o servicios con precio para cotizar en segundos."
                : "Prueba con otra búsqueda o categoría."
            }
            action={
              products.length === 0 ? (
                <Button onClick={openCreate}>
                  <Plus className="h-4 w-4" /> Agregar producto
                </Button>
              ) : null
            }
          />
        ) : (
          <ul className="divide-y divide-slate-100 overflow-hidden rounded-2xl bg-white shadow-sm">
            {filtered.map((p) => (
              <li key={p.id}>
                <button
                  type="button"
                  onClick={() => openEdit(p)}
                  className="flex w-full items-center gap-3 px-3.5 py-3 text-left active:bg-slate-50"
                >
                  <ProductThumb product={p} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[15px] font-semibold text-slate-900">
                      {p.name}
                    </p>
                    <p className="truncate text-xs text-slate-500">
                      {[p.sku, p.categoryName].filter(Boolean).join(" · ") ||
                        "Sin categoría"}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[15px] font-bold text-slate-900">
                      {formatMoney(p.price, currency, locale)}
                    </p>
                    <p className="text-xs text-slate-400">/ {p.unit}</p>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Botón flotante */}
      <button
        type="button"
        onClick={openCreate}
        className="no-print press fixed bottom-[calc(5.5rem+env(safe-area-inset-bottom))] right-4 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-ios-blue text-white shadow-lg shadow-blue-500/30 sm:right-[calc(50%-16rem+1rem)]"
        aria-label="Agregar producto"
      >
        <Plus className="h-7 w-7" strokeWidth={2.5} />
      </button>

      {/* Hoja de producto */}
      <Sheet
        open={sheet !== null}
        onClose={closeSheet}
        title={sheet?.mode === "edit" ? "Editar producto" : "Nuevo producto"}
        footer={
          <div className="flex gap-2">
            {sheet?.mode === "edit" ? (
              <Button
                type="button"
                variant="danger"
                onClick={remove}
                disabled={saving}
                aria-label="Eliminar"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            ) : null}
            <Button
              type="submit"
              form="product-form"
              full
              loading={saving}
            >
              {sheet?.mode === "edit" ? "Guardar cambios" : "Agregar al catálogo"}
            </Button>
          </div>
        }
      >
        <form id="product-form" onSubmit={submit} className="space-y-3 pt-1">
          <Field label="Nombre *">
            <Input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Ej. Instalación básica"
              autoFocus={sheet?.mode === "create"}
              required
            />
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Precio *">
              <Input
                type="number"
                inputMode="decimal"
                step="0.01"
                min="0"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                placeholder="0.00"
                required
              />
            </Field>
            <Field label="Unidad">
              <Select
                value={UNITS.includes(form.unit) ? form.unit : "__custom"}
                onChange={(e) =>
                  setForm({
                    ...form,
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
          {!UNITS.includes(form.unit) ? (
            <Field label="Unidad personalizada">
              <Input
                value={form.unit}
                onChange={(e) => setForm({ ...form, unit: e.target.value })}
                placeholder="Ej. caja, rollo, juego"
              />
            </Field>
          ) : null}
          <Field label="Categoría">
            <div className="flex gap-2">
              <Select
                value={form.categoryId}
                onChange={(e) =>
                  setForm({ ...form, categoryId: e.target.value })
                }
              >
                <option value="">Sin categoría</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </Select>
              <Button
                type="button"
                variant="secondary"
                onClick={() => setCatSheet(true)}
                aria-label="Administrar categorías"
              >
                <Tags className="h-4 w-4" />
              </Button>
            </div>
          </Field>
          <Field label="SKU / Código">
            <Input
              value={form.sku}
              onChange={(e) => setForm({ ...form, sku: e.target.value })}
              placeholder="Opcional"
            />
          </Field>
          <Field label="Descripción">
            <Textarea
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              placeholder="Detalles que aparecerán en la cotización"
            />
          </Field>
          <Field label="URL de imagen" hint="Opcional. Pega el enlace a una foto del producto.">
            <Input
              type="url"
              value={form.imageUrl}
              onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
              placeholder="https://…"
            />
          </Field>
          <div className="rounded-xl bg-white px-3.5 py-2">
            <Toggle
              checked={form.active}
              onChange={(v) => setForm({ ...form, active: v })}
              label="Activo"
              description="Los productos inactivos no aparecen al cotizar"
            />
          </div>
        </form>
      </Sheet>

      {/* Hoja de categorías */}
      <Sheet
        open={catSheet}
        onClose={() => setCatSheet(false)}
        title="Categorías"
      >
        <div className="space-y-3 pt-1">
          <div className="flex gap-2">
            <Input
              value={newCat}
              onChange={(e) => setNewCat(e.target.value)}
              placeholder="Nueva categoría"
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  void addCategory();
                }
              }}
            />
            <Button type="button" onClick={addCategory} loading={catBusy}>
              Agregar
            </Button>
          </div>
          {categories.length === 0 ? (
            <p className="px-1 text-sm text-slate-500">
              Aún no hay categorías. Úsalas para organizar tu catálogo.
            </p>
          ) : (
            <ul className="divide-y divide-slate-100 overflow-hidden rounded-2xl bg-white">
              {categories.map((c) => {
                const count = products.filter((p) => p.categoryId === c.id).length;
                return (
                  <li
                    key={c.id}
                    className="flex items-center justify-between px-3.5 py-2.5"
                  >
                    <div>
                      <p className="text-[15px] font-medium text-slate-900">
                        {c.name}
                      </p>
                      <p className="text-xs text-slate-500">
                        {count} producto{count === 1 ? "" : "s"}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeCategory(c)}
                      disabled={catBusy}
                      className="flex h-9 w-9 items-center justify-center rounded-full text-rose-500"
                      aria-label={`Eliminar ${c.name}`}
                    >
                      <Trash2 className="h-4.5 w-4.5" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </Sheet>
    </main>
  );
}

function Chip({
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
        "shrink-0 rounded-full px-3.5 py-1.5 text-sm font-medium transition",
        active ? "bg-slate-900 text-white" : "bg-white text-slate-600 shadow-sm",
      )}
    >
      {children}
    </button>
  );
}

export function ProductThumb({
  product,
  size = "md",
}: {
  product: { name: string; imageUrl: string | null };
  size?: "sm" | "md";
}) {
  const dim = size === "sm" ? "h-10 w-10 text-sm" : "h-12 w-12 text-base";
  if (product.imageUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={product.imageUrl}
        alt=""
        className={cn("shrink-0 rounded-xl bg-slate-100 object-cover", dim)}
        loading="lazy"
      />
    );
  }
  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-50 to-indigo-100 font-bold text-ios-blue",
        dim,
      )}
    >
      {initials(product.name) || "?"}
    </div>
  );
}
