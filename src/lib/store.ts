"use client";

import type {
  Category,
  Client,
  Product,
  Quote,
  QuoteItem,
  Settings,
} from "@/db/schema";
import {
  computeTotals,
  isQuoteStatus,
  round2,
  toNumber,
  type DiscountType,
  type QuoteStatus,
} from "@/lib/utils";
import type { QuoteDesign } from "@/lib/design";

export const STORAGE_KEY = "cotizador:v1";
export const STORE_CHANGED_EVENT = "cotizador:changed";

export interface StoreData {
  settings: Settings;
  categories: Category[];
  products: Product[];
  clients: Client[];
  quotes: Quote[];
  quoteItems: QuoteItem[];
  counters: {
    category: number;
    product: number;
    client: number;
    quote: number;
    quoteItem: number;
  };
}

const nowIso = () => new Date().toISOString();

function defaultSettings(): Settings {
  return {
    id: 1,
    businessName: "Mi Negocio",
    ownerName: "",
    phone: "",
    email: "",
    address: "",
    website: "",
    logoUrl: "",
    currency: "MXN",
    locale: "es-MX",
    taxRate: 16,
    taxLabel: "IVA",
    applyTaxDefault: true,
    quotePrefix: "COT",
    validityDays: 15,
    terms:
      "Precios sujetos a cambio sin previo aviso. Cotización válida hasta la fecha indicada.",
    updatedAt: nowIso(),
  };
}

function seedData(): StoreData {
  const t = nowIso();
  const categories: Category[] = [
    { id: 1, name: "Servicios", sortOrder: 1, createdAt: t },
    { id: 2, name: "Productos", sortOrder: 2, createdAt: t },
    { id: 3, name: "Materiales", sortOrder: 3, createdAt: t },
  ];
  const products: Product[] = [
    {
      id: 1,
      name: "Instalación básica",
      description: "Mano de obra por instalación estándar (hasta 2 horas).",
      sku: "SRV-001",
      price: 850,
      unit: "servicio",
      categoryId: 1,
      imageUrl: null,
      active: true,
      createdAt: t,
      updatedAt: t,
    },
    {
      id: 2,
      name: "Visita técnica",
      description: "Diagnóstico en sitio dentro de la ciudad.",
      sku: "SRV-002",
      price: 350,
      unit: "visita",
      categoryId: 1,
      imageUrl: null,
      active: true,
      createdAt: t,
      updatedAt: t,
    },
    {
      id: 3,
      name: "Mantenimiento mensual",
      description: "Plan de mantenimiento preventivo mensual.",
      sku: "SRV-003",
      price: 1200,
      unit: "mes",
      categoryId: 1,
      imageUrl: null,
      active: true,
      createdAt: t,
      updatedAt: t,
    },
    {
      id: 4,
      name: "Kit de herramientas",
      description: "Kit profesional de 24 piezas.",
      sku: "PRD-001",
      price: 1499,
      unit: "kit",
      categoryId: 2,
      imageUrl: null,
      active: true,
      createdAt: t,
      updatedAt: t,
    },
    {
      id: 5,
      name: "Lámpara LED 18W",
      description: "Panel LED empotrable luz fría.",
      sku: "PRD-002",
      price: 189,
      unit: "pza",
      categoryId: 2,
      imageUrl: null,
      active: true,
      createdAt: t,
      updatedAt: t,
    },
    {
      id: 6,
      name: "Cable calibre 12",
      description: "Cable THW-LS 600V, precio por metro.",
      sku: "MAT-001",
      price: 18.5,
      unit: "m",
      categoryId: 3,
      imageUrl: null,
      active: true,
      createdAt: t,
      updatedAt: t,
    },
    {
      id: 7,
      name: "Pintura vinílica",
      description: "Cubeta 19 L, color a elegir.",
      sku: "MAT-002",
      price: 1350,
      unit: "cubeta",
      categoryId: 3,
      imageUrl: null,
      active: true,
      createdAt: t,
      updatedAt: t,
    },
  ];
  const clients: Client[] = [
    {
      id: 1,
      name: "Juan Pérez",
      company: "Constructora Pérez SA de CV",
      phone: "55 9876 5432",
      email: "juan@constructoraperez.com",
      address: "Av. Reforma 123, CDMX",
      notes: "",
      createdAt: t,
    },
  ];
  return {
    settings: defaultSettings(),
    categories,
    products,
    clients,
    quotes: [],
    quoteItems: [],
    counters: { category: 3, product: 7, client: 1, quote: 0, quoteItem: 0 },
  };
}

function isBrowser() {
  return typeof window !== "undefined" && typeof localStorage !== "undefined";
}

export function loadStore(): StoreData {
  if (!isBrowser()) return seedData();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const seeded = seedData();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
      return seeded;
    }
    const parsed = JSON.parse(raw) as Partial<StoreData>;
    // Asegurar campos mínimos por si la estructura evoluciona
    return {
      settings: { ...defaultSettings(), ...(parsed.settings ?? {}) },
      categories: Array.isArray(parsed.categories) ? parsed.categories : [],
      products: Array.isArray(parsed.products) ? parsed.products : [],
      clients: Array.isArray(parsed.clients) ? parsed.clients : [],
      quotes: Array.isArray(parsed.quotes) ? parsed.quotes : [],
      quoteItems: Array.isArray(parsed.quoteItems) ? parsed.quoteItems : [],
      counters: {
        category: 0,
        product: 0,
        client: 0,
        quote: 0,
        quoteItem: 0,
        ...(parsed.counters ?? {}),
      },
    };
  } catch {
    const seeded = seedData();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
    } catch {
      /* ignore */
    }
    return seeded;
  }
}

export function saveStore(data: StoreData) {
  if (!isBrowser()) return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  // Avisa a la sincronización para que suba el cambio a la base de datos.
  window.dispatchEvent(new Event(STORE_CHANGED_EVENT));
}

function nextId(data: StoreData, key: keyof StoreData["counters"]): number {
  const max =
    key === "category"
      ? data.categories.reduce((m, x) => Math.max(m, x.id), 0)
      : key === "product"
        ? data.products.reduce((m, x) => Math.max(m, x.id), 0)
        : key === "client"
          ? data.clients.reduce((m, x) => Math.max(m, x.id), 0)
          : key === "quote"
            ? data.quotes.reduce((m, x) => Math.max(m, x.id), 0)
            : data.quoteItems.reduce((m, x) => Math.max(m, x.id), 0);
  const id = Math.max(data.counters[key] + 1, max + 1);
  data.counters[key] = id;
  return id;
}

/* ---------- Consultas derivadas ---------- */

export type ProductWithCategory = Product & { categoryName: string | null };

export function getProductsWithCategory(data: StoreData): ProductWithCategory[] {
  const catMap = new Map(data.categories.map((c) => [c.id, c.name]));
  return [...data.products]
    .sort((a, b) => a.name.localeCompare(b.name, "es"))
    .map((p) => ({
      ...p,
      categoryName: p.categoryId ? (catMap.get(p.categoryId) ?? null) : null,
    }));
}

export function getQuoteWithItems(data: StoreData, id: number) {
  const quote = data.quotes.find((q) => q.id === id);
  if (!quote) return null;
  const items = data.quoteItems
    .filter((it) => it.quoteId === id)
    .sort((a, b) => a.sortOrder - b.sortOrder || a.id - b.id);
  return { quote, items };
}

export function getDashboardStats(data: StoreData) {
  const now = new Date();
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1).getTime();
  const quotes = data.quotes;
  const month = quotes.filter((q) => new Date(q.createdAt).getTime() >= monthStart);
  const accepted = quotes.filter((q) => q.status === "aceptada");
  const pending = quotes.filter(
    (q) => q.status === "borrador" || q.status === "enviada",
  );
  const recent = [...quotes]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime() || b.id - a.id,
    )
    .slice(0, 6);
  return {
    monthCount: month.length,
    monthAmount: month.reduce((s, q) => s + q.total, 0),
    acceptedCount: accepted.length,
    acceptedAmount: accepted.reduce((s, q) => s + q.total, 0),
    pendingCount: pending.length,
    productCount: data.products.filter((p) => p.active).length,
    clientCount: data.clients.length,
    recent,
  };
}

/* ---------- Ajustes ---------- */

export function updateSettings(
  data: StoreData,
  patch: Partial<Omit<Settings, "id">>,
): Settings {
  data.settings = { ...data.settings, ...patch, id: 1, updatedAt: nowIso() };
  return data.settings;
}

/* ---------- Categorías ---------- */

export function createCategory(data: StoreData, name: string): Category {
  const maxOrder = data.categories.reduce((m, c) => Math.max(m, c.sortOrder), 0);
  const cat: Category = {
    id: nextId(data, "category"),
    name: name.trim(),
    sortOrder: maxOrder + 1,
    createdAt: nowIso(),
  };
  data.categories.push(cat);
  return cat;
}

export function updateCategory(data: StoreData, id: number, name: string) {
  const c = data.categories.find((x) => x.id === id);
  if (!c) return null;
  c.name = name.trim();
  return c;
}

export function deleteCategory(data: StoreData, id: number) {
  data.categories = data.categories.filter((c) => c.id !== id);
  data.products = data.products.map((p) =>
    p.categoryId === id ? { ...p, categoryId: null } : p,
  );
}

/* ---------- Productos ---------- */

export interface ProductInput {
  name: string;
  description: string | null;
  sku: string | null;
  price: number;
  unit: string;
  categoryId: number | null;
  imageUrl: string | null;
  active: boolean;
}

export function createProduct(data: StoreData, input: ProductInput): Product {
  const t = nowIso();
  const p: Product = {
    id: nextId(data, "product"),
    name: input.name.trim(),
    description: input.description,
    sku: input.sku,
    price: round2(Math.max(toNumber(input.price), 0)),
    unit: input.unit || "pza",
    categoryId: input.categoryId,
    imageUrl: input.imageUrl,
    active: input.active,
    createdAt: t,
    updatedAt: t,
  };
  data.products.push(p);
  return p;
}

export function updateProduct(
  data: StoreData,
  id: number,
  input: ProductInput,
): Product | null {
  const idx = data.products.findIndex((p) => p.id === id);
  if (idx < 0) return null;
  data.products[idx] = {
    ...data.products[idx],
    name: input.name.trim(),
    description: input.description,
    sku: input.sku,
    price: round2(Math.max(toNumber(input.price), 0)),
    unit: input.unit || "pza",
    categoryId: input.categoryId,
    imageUrl: input.imageUrl,
    active: input.active,
    updatedAt: nowIso(),
  };
  return data.products[idx];
}

export function deleteProduct(data: StoreData, id: number) {
  data.products = data.products.filter((p) => p.id !== id);
}

/* ---------- Clientes ---------- */

export interface ClientInput {
  name: string;
  company: string | null;
  phone: string | null;
  email: string | null;
  address: string | null;
  notes: string | null;
}

export function createClient(data: StoreData, input: ClientInput): Client {
  const c: Client = {
    id: nextId(data, "client"),
    name: input.name.trim(),
    company: input.company,
    phone: input.phone,
    email: input.email,
    address: input.address,
    notes: input.notes,
    createdAt: nowIso(),
  };
  data.clients.push(c);
  return c;
}

export function updateClient(
  data: StoreData,
  id: number,
  input: ClientInput,
): Client | null {
  const idx = data.clients.findIndex((c) => c.id === id);
  if (idx < 0) return null;
  data.clients[idx] = { ...data.clients[idx], ...input, name: input.name.trim() };
  return data.clients[idx];
}

export function deleteClient(data: StoreData, id: number) {
  data.clients = data.clients.filter((c) => c.id !== id);
  data.quotes = data.quotes.map((q) =>
    q.clientId === id ? { ...q, clientId: null } : q,
  );
}

/* ---------- Cotizaciones ---------- */

export interface QuoteItemInput {
  productId: number | null;
  name: string;
  description: string | null;
  unit: string;
  unitPrice: number;
  quantity: number;
}

export interface QuoteInput {
  clientId: number | null;
  clientName: string;
  clientCompany: string | null;
  clientPhone: string | null;
  clientEmail: string | null;
  saveClient: boolean;
  status: QuoteStatus;
  discountType: DiscountType;
  discountValue: number;
  applyTax: boolean;
  taxRate: number;
  notes: string | null;
  validUntil: string | null; // ISO o yyyy-mm-dd
  design: QuoteDesign | null;
  items: QuoteItemInput[];
}

function normalizeValidUntil(value: string | null): string | null {
  if (!value) return null;
  const d = new Date(value.length <= 10 ? `${value}T12:00:00` : value);
  return Number.isNaN(d.getTime()) ? null : d.toISOString();
}

export function saveQuote(
  data: StoreData,
  input: QuoteInput,
  quoteId: number | null,
): Quote {
  let clientId = input.clientId;
  if (!clientId && input.saveClient && input.clientName.trim()) {
    const created = createClient(data, {
      name: input.clientName,
      company: input.clientCompany,
      phone: input.clientPhone,
      email: input.clientEmail,
      address: null,
      notes: null,
    });
    clientId = created.id;
  }

  const totals = computeTotals(
    input.items,
    input.discountType,
    input.discountValue,
    input.applyTax,
    input.taxRate,
  );
  const t = nowIso();
  const base: Omit<Quote, "id" | "createdAt"> = {
    clientId,
    clientName: input.clientName || "Cliente",
    clientCompany: input.clientCompany,
    clientPhone: input.clientPhone,
    clientEmail: input.clientEmail,
    status: isQuoteStatus(input.status) ? input.status : "borrador",
    subtotal: totals.subtotal,
    discountType: input.discountType,
    discountValue: input.discountValue,
    discountAmount: totals.discountAmount,
    applyTax: input.applyTax,
    taxRate: input.taxRate,
    taxAmount: totals.taxAmount,
    total: totals.total,
    notes: input.notes,
    design: input.design,
    validUntil: normalizeValidUntil(input.validUntil),
    updatedAt: t,
  };

  let id: number;
  if (quoteId && data.quotes.some((q) => q.id === quoteId)) {
    id = quoteId;
    data.quotes = data.quotes.map((q) =>
      q.id === id ? { ...q, ...base } : q,
    );
    data.quoteItems = data.quoteItems.filter((it) => it.quoteId !== id);
  } else {
    id = nextId(data, "quote");
    data.quotes.push({ id, createdAt: t, ...base });
  }

  input.items.forEach((it, index) => {
    const item: QuoteItem = {
      id: nextId(data, "quoteItem"),
      quoteId: id,
      productId: it.productId,
      name: it.name,
      description: it.description,
      unit: it.unit || "pza",
      unitPrice: round2(Math.max(toNumber(it.unitPrice), 0)),
      quantity: round2(Math.max(toNumber(it.quantity), 0.01)),
      total: round2(Math.max(toNumber(it.unitPrice), 0) * Math.max(toNumber(it.quantity), 0.01)),
      sortOrder: index,
    };
    data.quoteItems.push(item);
  });

  return data.quotes.find((q) => q.id === id)!;
}

export function deleteQuote(data: StoreData, id: number) {
  data.quotes = data.quotes.filter((q) => q.id !== id);
  data.quoteItems = data.quoteItems.filter((it) => it.quoteId !== id);
}

export function setQuoteStatus(
  data: StoreData,
  id: number,
  status: QuoteStatus,
): Quote | null {
  const q = data.quotes.find((x) => x.id === id);
  if (!q) return null;
  q.status = status;
  q.updatedAt = nowIso();
  return q;
}

export function duplicateQuote(data: StoreData, id: number): Quote | null {
  const found = getQuoteWithItems(data, id);
  if (!found) return null;
  const { quote, items } = found;
  return saveQuote(
    data,
    {
      clientId: quote.clientId,
      clientName: quote.clientName,
      clientCompany: quote.clientCompany,
      clientPhone: quote.clientPhone,
      clientEmail: quote.clientEmail,
      saveClient: false,
      status: "borrador",
      discountType: (quote.discountType === "amount" ? "amount" : "percent") as DiscountType,
      discountValue: quote.discountValue,
      applyTax: quote.applyTax,
      taxRate: quote.taxRate,
      notes: quote.notes,
      validUntil: null,
      design: quote.design ?? null,
      items: items.map((it) => ({
        productId: it.productId,
        name: it.name,
        description: it.description,
        unit: it.unit,
        unitPrice: it.unitPrice,
        quantity: it.quantity,
      })),
    },
    null,
  );
}
