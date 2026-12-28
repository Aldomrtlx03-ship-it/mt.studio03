"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  FilePlus2,
  MessageCircle,
  Pencil,
  Phone,
  Plus,
  Trash2,
  Users,
} from "lucide-react";
import type { Client } from "@/db/schema";
import {
  Button,
  EmptyState,
  Field,
  Input,
  PageHeader,
  SearchBar,
  Sheet,
  Textarea,
  toast,
} from "@/components/ui";
import { digitsOnly, initials } from "@/lib/utils";
import {
  loadStore,
  saveStore,
  createClient,
  updateClient,
  deleteClient,
  type StoreData,
} from "@/lib/store";

type SheetState = { mode: "create" } | { mode: "edit"; client: Client } | null;

interface FormState {
  name: string;
  company: string;
  phone: string;
  email: string;
  address: string;
  notes: string;
}

const emptyForm: FormState = {
  name: "",
  company: "",
  phone: "",
  email: "",
  address: "",
  notes: "",
};

export function ClientsClient({
  data,
  onReload,
  openNew,
}: {
  data: StoreData;
  onReload: () => void;
  openNew: boolean;
}) {
  const router = useRouter();
  const clients = [...data.clients].sort((a, b) => a.name.localeCompare(b.name, "es"));
  const [search, setSearch] = useState("");
  const [sheet, setSheet] = useState<SheetState>(null);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (openNew) {
      setForm(emptyForm);
      setSheet({ mode: "create" });
    }
  }, [openNew]);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return clients;
    return clients.filter((c) =>
      [c.name, c.company, c.phone, c.email]
        .filter(Boolean)
        .some((v) => (v as string).toLowerCase().includes(term)),
    );
  }, [clients, search]);

  const openCreate = () => {
    setForm(emptyForm);
    setSheet({ mode: "create" });
  };
  const openEdit = (c: Client) => {
    setForm({
      name: c.name,
      company: c.company ?? "",
      phone: c.phone ?? "",
      email: c.email ?? "",
      address: c.address ?? "",
      notes: c.notes ?? "",
    });
    setSheet({ mode: "edit", client: c });
  };
  const closeSheet = () => {
    setSheet(null);
    if (openNew) router.replace("/clientes");
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!sheet) return;
    if (!form.name.trim()) {
      toast("Escribe el nombre del cliente.", "error");
      return;
    }
    setSaving(true);
    try {
      const store = loadStore();
      const input = {
        name: form.name,
        company: form.company.trim() || null,
        phone: form.phone.trim() || null,
        email: form.email.trim() || null,
        address: form.address.trim() || null,
        notes: form.notes.trim() || null,
      };
      if (sheet.mode === "create") {
        createClient(store, input);
        toast("Cliente agregado");
      } else {
        updateClient(store, sheet.client.id, input);
        toast("Cliente actualizado");
      }
      saveStore(store);
      closeSheet();
      onReload();
    } catch (err) {
      toast(err instanceof Error ? err.message : "Error", "error");
    } finally {
      setSaving(false);
    }
  };

  const remove = () => {
    if (!sheet || sheet.mode !== "edit") return;
    if (!confirm(`¿Eliminar a "${sheet.client.name}"? Sus cotizaciones se conservan.`))
      return;
    setSaving(true);
    try {
      const store = loadStore();
      deleteClient(store, sheet.client.id);
      saveStore(store);
      toast("Cliente eliminado");
      closeSheet();
      onReload();
    } catch (err) {
      toast(err instanceof Error ? err.message : "Error", "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="pb-nav">
      <PageHeader
        title="Clientes"
        subtitle={`${clients.length} registrado${clients.length === 1 ? "" : "s"}`}
        right={
          <button
            type="button"
            onClick={openCreate}
            className="press flex h-10 w-10 items-center justify-center rounded-full text-ios-blue"
            aria-label="Agregar cliente"
          >
            <Plus className="h-7 w-7" />
          </button>
        }
      />

      <div className="space-y-3 px-4 pt-3">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Buscar cliente, empresa o teléfono"
        />

        {filtered.length === 0 ? (
          <EmptyState
            icon={<Users className="h-7 w-7" />}
            title={clients.length === 0 ? "Sin clientes aún" : "Sin resultados"}
            description={
              clients.length === 0
                ? "Guarda a tus clientes para cotizarles más rápido."
                : "Prueba con otro término de búsqueda."
            }
            action={
              clients.length === 0 ? (
                <Button onClick={openCreate}>
                  <Plus className="h-4 w-4" /> Agregar cliente
                </Button>
              ) : null
            }
          />
        ) : (
          <ul className="space-y-2">
            {filtered.map((c) => {
              const phone = digitsOnly(c.phone);
              return (
                <li key={c.id} className="overflow-hidden rounded-2xl bg-white shadow-sm">
                  <div className="flex items-center gap-3 px-3.5 pt-3 pb-2">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-sm font-bold text-emerald-700">
                      {initials(c.name)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[15px] font-semibold text-slate-900">
                        {c.name}
                      </p>
                      <p className="truncate text-xs text-slate-500">
                        {[c.company, c.phone, c.email].filter(Boolean).join(" · ") ||
                          "Sin datos de contacto"}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => openEdit(c)}
                      className="flex h-9 w-9 items-center justify-center rounded-full text-slate-400"
                      aria-label="Editar"
                    >
                      <Pencil className="h-4.5 w-4.5" />
                    </button>
                  </div>
                  <div className="grid grid-cols-3 divide-x divide-slate-100 border-t border-slate-100 text-xs font-semibold">
                    <a
                      href={phone ? `tel:${phone}` : undefined}
                      aria-disabled={!phone}
                      className={`flex items-center justify-center gap-1.5 py-2.5 ${phone ? "text-slate-700" : "pointer-events-none text-slate-300"}`}
                    >
                      <Phone className="h-4 w-4" /> Llamar
                    </a>
                    <a
                      href={phone ? `https://wa.me/${phone}` : undefined}
                      target="_blank"
                      rel="noreferrer"
                      aria-disabled={!phone}
                      className={`flex items-center justify-center gap-1.5 py-2.5 ${phone ? "text-emerald-600" : "pointer-events-none text-slate-300"}`}
                    >
                      <MessageCircle className="h-4 w-4" /> WhatsApp
                    </a>
                    <Link
                      href={`/cotizaciones/nueva?cliente=${c.id}`}
                      className="flex items-center justify-center gap-1.5 py-2.5 text-ios-blue"
                    >
                      <FilePlus2 className="h-4 w-4" /> Cotizar
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <Sheet
        open={sheet !== null}
        onClose={closeSheet}
        title={sheet?.mode === "edit" ? "Editar cliente" : "Nuevo cliente"}
        footer={
          <div className="flex gap-2">
            {sheet?.mode === "edit" ? (
              <Button type="button" variant="danger" onClick={remove} disabled={saving} aria-label="Eliminar">
                <Trash2 className="h-4 w-4" />
              </Button>
            ) : null}
            <Button type="submit" form="client-form" full loading={saving}>
              {sheet?.mode === "edit" ? "Guardar cambios" : "Guardar cliente"}
            </Button>
          </div>
        }
      >
        <form id="client-form" onSubmit={submit} className="space-y-3 pt-1">
          <Field label="Nombre *">
            <Input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Nombre del contacto"
              autoFocus={sheet?.mode === "create"}
              required
            />
          </Field>
          <Field label="Empresa">
            <Input
              value={form.company}
              onChange={(e) => setForm({ ...form, company: e.target.value })}
              placeholder="Opcional"
            />
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Teléfono">
              <Input
                type="tel"
                inputMode="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="55 0000 0000"
              />
            </Field>
            <Field label="Correo">
              <Input
                type="email"
                inputMode="email"
                autoCapitalize="none"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="correo@…"
              />
            </Field>
          </div>
          <Field label="Dirección">
            <Input
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              placeholder="Opcional"
            />
          </Field>
          <Field label="Notas">
            <Textarea
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              placeholder="Preferencias, horarios, etc."
            />
          </Field>
        </form>
      </Sheet>
    </main>
  );
}
