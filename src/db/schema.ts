import {
  pgTable,
  serial,
  text,
  integer,
  numeric,
  boolean,
  jsonb,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";
import type { QuoteDesign } from "@/lib/design";

// ---------- Ajustes del negocio (una sola fila) ----------
export const settings = pgTable("settings", {
  id: serial("id").primaryKey(),
  businessName: text("business_name").notNull().default("Mi Negocio"),
  ownerName: text("owner_name"),
  phone: text("phone"),
  email: text("email"),
  address: text("address"),
  website: text("website"),
  logoUrl: text("logo_url"),
  currency: varchar("currency", { length: 3 }).notNull().default("MXN"),
  locale: text("locale").notNull().default("es-MX"),
  taxRate: numeric("tax_rate", { precision: 5, scale: 2, mode: "number" })
    .notNull()
    .default(16),
  taxLabel: text("tax_label").notNull().default("IVA"),
  applyTaxDefault: boolean("apply_tax_default").notNull().default(true),
  quotePrefix: text("quote_prefix").notNull().default("COT"),
  validityDays: integer("validity_days").notNull().default(15),
  terms: text("terms"),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

// ---------- Categorías del catálogo ----------
export const categories = pgTable("categories", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

// ---------- Productos / servicios ----------
export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  sku: text("sku"),
  price: numeric("price", { precision: 12, scale: 2, mode: "number" })
    .notNull()
    .default(0),
  unit: text("unit").notNull().default("pza"),
  categoryId: integer("category_id").references(() => categories.id, {
    onDelete: "set null",
  }),
  imageUrl: text("image_url"),
  active: boolean("active").notNull().default(true),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

// ---------- Clientes ----------
export const clients = pgTable("clients", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  company: text("company"),
  phone: text("phone"),
  email: text("email"),
  address: text("address"),
  notes: text("notes"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

// ---------- Cotizaciones ----------
export const quotes = pgTable("quotes", {
  id: serial("id").primaryKey(),
  clientId: integer("client_id").references(() => clients.id, {
    onDelete: "set null",
  }),
  // Snapshot de los datos del cliente al momento de cotizar
  clientName: text("client_name").notNull().default("Cliente"),
  clientCompany: text("client_company"),
  clientPhone: text("client_phone"),
  clientEmail: text("client_email"),
  status: text("status").notNull().default("borrador"), // borrador | enviada | aceptada | rechazada
  subtotal: numeric("subtotal", { precision: 12, scale: 2, mode: "number" })
    .notNull()
    .default(0),
  discountType: text("discount_type").notNull().default("percent"), // percent | amount
  discountValue: numeric("discount_value", {
    precision: 12,
    scale: 2,
    mode: "number",
  })
    .notNull()
    .default(0),
  discountAmount: numeric("discount_amount", {
    precision: 12,
    scale: 2,
    mode: "number",
  })
    .notNull()
    .default(0),
  applyTax: boolean("apply_tax").notNull().default(true),
  taxRate: numeric("tax_rate", { precision: 5, scale: 2, mode: "number" })
    .notNull()
    .default(16),
  taxAmount: numeric("tax_amount", { precision: 12, scale: 2, mode: "number" })
    .notNull()
    .default(0),
  total: numeric("total", { precision: 12, scale: 2, mode: "number" })
    .notNull()
    .default(0),
  notes: text("notes"),
  validUntil: timestamp("valid_until", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

// ---------- Partidas de la cotización ----------
export const quoteItems = pgTable("quote_items", {
  id: serial("id").primaryKey(),
  quoteId: integer("quote_id")
    .notNull()
    .references(() => quotes.id, { onDelete: "cascade" }),
  productId: integer("product_id").references(() => products.id, {
    onDelete: "set null",
  }),
  name: text("name").notNull(),
  description: text("description"),
  unit: text("unit").notNull().default("pza"),
  unitPrice: numeric("unit_price", { precision: 12, scale: 2, mode: "number" })
    .notNull()
    .default(0),
  quantity: numeric("quantity", { precision: 12, scale: 2, mode: "number" })
    .notNull()
    .default(1),
  total: numeric("total", { precision: 12, scale: 2, mode: "number" })
    .notNull()
    .default(0),
  sortOrder: integer("sort_order").notNull().default(0),
});

// ---------- Diseño de la lámina (una fila por cotización) ----------
// Va en tabla aparte para no alterar "quotes"; la app la crea sola si falta
// (ver ensureDesignTable en lib/data.ts).
export const quoteDesigns = pgTable("quote_designs", {
  quoteId: integer("quote_id")
    .primaryKey()
    .references(() => quotes.id, { onDelete: "cascade" }),
  data: jsonb("data").$type<QuoteDesign>().notNull(),
  photo: text("photo"), // data URL JPEG/PNG ya comprimida
});

// ---------- Tipos inferidos ----------
export type Settings = typeof settings.$inferSelect;
export type Category = typeof categories.$inferSelect;
export type Product = typeof products.$inferSelect;
export type Client = typeof clients.$inferSelect;
export type Quote = typeof quotes.$inferSelect;
export type QuoteItem = typeof quoteItems.$inferSelect;
