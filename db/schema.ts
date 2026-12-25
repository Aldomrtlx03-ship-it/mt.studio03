// Esquema de la base de datos (Netlify Database / Postgres).
// Aquí se guardan los costos fijos (catálogo), clientes, cotizaciones y ajustes.
import {
  boolean,
  doublePrecision,
  integer,
  jsonb,
  pgTable,
  text,
  timestamp,
} from "drizzle-orm/pg-core";
import type { QuoteDesign } from "../src/lib/design";

const ts = (name: string) =>
  timestamp(name, { withTimezone: true, mode: "date" }).notNull().defaultNow();

export const settings = pgTable("settings", {
  id: integer().primaryKey(),
  businessName: text("business_name").notNull(),
  ownerName: text("owner_name"),
  phone: text(),
  email: text(),
  address: text(),
  website: text(),
  logoUrl: text("logo_url"),
  currency: text().notNull().default("MXN"),
  locale: text().notNull().default("es-MX"),
  taxRate: doublePrecision("tax_rate").notNull().default(16),
  taxLabel: text("tax_label").notNull().default("IVA"),
  applyTaxDefault: boolean("apply_tax_default").notNull().default(true),
  quotePrefix: text("quote_prefix").notNull().default("COT"),
  validityDays: integer("validity_days").notNull().default(15),
  terms: text(),
  updatedAt: ts("updated_at"),
});

export const categories = pgTable("categories", {
  id: integer().primaryKey(),
  name: text().notNull(),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: ts("created_at"),
});

export const products = pgTable("products", {
  id: integer().primaryKey(),
  name: text().notNull(),
  description: text(),
  sku: text(),
  price: doublePrecision().notNull().default(0),
  unit: text().notNull().default("pza"),
  categoryId: integer("category_id"),
  imageUrl: text("image_url"),
  active: boolean().notNull().default(true),
  createdAt: ts("created_at"),
  updatedAt: ts("updated_at"),
});

export const clients = pgTable("clients", {
  id: integer().primaryKey(),
  name: text().notNull(),
  company: text(),
  phone: text(),
  email: text(),
  address: text(),
  notes: text(),
  createdAt: ts("created_at"),
});

export const quotes = pgTable("quotes", {
  id: integer().primaryKey(),
  clientId: integer("client_id"),
  clientName: text("client_name").notNull(),
  clientCompany: text("client_company"),
  clientPhone: text("client_phone"),
  clientEmail: text("client_email"),
  status: text().notNull().default("borrador"),
  subtotal: doublePrecision().notNull().default(0),
  discountType: text("discount_type").notNull().default("percent"),
  discountValue: doublePrecision("discount_value").notNull().default(0),
  discountAmount: doublePrecision("discount_amount").notNull().default(0),
  applyTax: boolean("apply_tax").notNull().default(true),
  taxRate: doublePrecision("tax_rate").notNull().default(16),
  taxAmount: doublePrecision("tax_amount").notNull().default(0),
  total: doublePrecision().notNull().default(0),
  notes: text(),
  design: jsonb().$type<QuoteDesign>(),
  validUntil: timestamp("valid_until", { withTimezone: true, mode: "date" }),
  createdAt: ts("created_at"),
  updatedAt: ts("updated_at"),
});

export const quoteItems = pgTable("quote_items", {
  id: integer().primaryKey(),
  quoteId: integer("quote_id").notNull(),
  productId: integer("product_id"),
  name: text().notNull(),
  description: text(),
  unit: text().notNull().default("pza"),
  unitPrice: doublePrecision("unit_price").notNull().default(0),
  quantity: doublePrecision().notNull().default(1),
  total: doublePrecision().notNull().default(0),
  sortOrder: integer("sort_order").notNull().default(0),
});

// Fotos de las láminas. Van aparte para no volver pesada la sincronización.
// Nunca se modifican: al cambiar la foto se crea otra con un id nuevo, así una
// cotización y su duplicado pueden compartirla.
export const quotePhotos = pgTable("quote_photos", {
  id: text().primaryKey(),
  data: text().notNull(),
  createdAt: ts("created_at"),
});

// Control de sincronización: una sola fila con la versión actual de los datos.
export const syncState = pgTable("sync_state", {
  id: integer().primaryKey(),
  revision: integer().notNull().default(0),
  updatedAt: ts("updated_at"),
});
