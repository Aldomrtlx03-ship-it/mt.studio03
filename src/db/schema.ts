// Tipos de datos de la app (se guardan en Netlify Database; ver db/schema.ts).
// Este archivo ya no usa Drizzle/base de datos; mantiene los mismos nombres
// y campos para compatibilidad con los componentes.

import type { QuoteDesign } from "@/lib/design";

export interface Settings {
  id: number;
  businessName: string;
  ownerName: string | null;
  phone: string | null;
  email: string | null;
  address: string | null;
  website: string | null;
  logoUrl: string | null;
  currency: string;
  locale: string;
  taxRate: number;
  taxLabel: string;
  applyTaxDefault: boolean;
  quotePrefix: string;
  validityDays: number;
  terms: string | null;
  updatedAt: string;
}

export interface Category {
  id: number;
  name: string;
  sortOrder: number;
  createdAt: string;
}

export interface Product {
  id: number;
  name: string;
  description: string | null;
  sku: string | null;
  price: number;
  unit: string;
  categoryId: number | null;
  imageUrl: string | null;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Client {
  id: number;
  name: string;
  company: string | null;
  phone: string | null;
  email: string | null;
  address: string | null;
  notes: string | null;
  createdAt: string;
}

export interface Quote {
  id: number;
  clientId: number | null;
  clientName: string;
  clientCompany: string | null;
  clientPhone: string | null;
  clientEmail: string | null;
  status: string; // borrador | enviada | aceptada | rechazada
  subtotal: number;
  discountType: string; // percent | amount
  discountValue: number;
  discountAmount: number;
  applyTax: boolean;
  taxRate: number;
  taxAmount: number;
  total: number;
  notes: string | null;
  /** Sin valor en cotizaciones anteriores a la lámina */
  design?: QuoteDesign | null;
  validUntil: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface QuoteItem {
  id: number;
  quoteId: number;
  productId: number | null;
  name: string;
  description: string | null;
  unit: string;
  unitPrice: number;
  quantity: number;
  total: number;
  sortOrder: number;
}
