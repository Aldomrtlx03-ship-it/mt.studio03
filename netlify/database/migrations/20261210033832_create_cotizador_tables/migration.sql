CREATE TABLE "categories" (
	"id" integer PRIMARY KEY,
	"name" text NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "clients" (
	"id" integer PRIMARY KEY,
	"name" text NOT NULL,
	"company" text,
	"phone" text,
	"email" text,
	"address" text,
	"notes" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "products" (
	"id" integer PRIMARY KEY,
	"name" text NOT NULL,
	"description" text,
	"sku" text,
	"price" double precision DEFAULT 0 NOT NULL,
	"unit" text DEFAULT 'pza' NOT NULL,
	"category_id" integer,
	"image_url" text,
	"active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "quote_items" (
	"id" integer PRIMARY KEY,
	"quote_id" integer NOT NULL,
	"product_id" integer,
	"name" text NOT NULL,
	"description" text,
	"unit" text DEFAULT 'pza' NOT NULL,
	"unit_price" double precision DEFAULT 0 NOT NULL,
	"quantity" double precision DEFAULT 1 NOT NULL,
	"total" double precision DEFAULT 0 NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL
);
--> statement-breakpoint
CREATE TABLE "quotes" (
	"id" integer PRIMARY KEY,
	"client_id" integer,
	"client_name" text NOT NULL,
	"client_company" text,
	"client_phone" text,
	"client_email" text,
	"status" text DEFAULT 'borrador' NOT NULL,
	"subtotal" double precision DEFAULT 0 NOT NULL,
	"discount_type" text DEFAULT 'percent' NOT NULL,
	"discount_value" double precision DEFAULT 0 NOT NULL,
	"discount_amount" double precision DEFAULT 0 NOT NULL,
	"apply_tax" boolean DEFAULT true NOT NULL,
	"tax_rate" double precision DEFAULT 16 NOT NULL,
	"tax_amount" double precision DEFAULT 0 NOT NULL,
	"total" double precision DEFAULT 0 NOT NULL,
	"notes" text,
	"valid_until" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "settings" (
	"id" integer PRIMARY KEY,
	"business_name" text NOT NULL,
	"owner_name" text,
	"phone" text,
	"email" text,
	"address" text,
	"website" text,
	"logo_url" text,
	"currency" text DEFAULT 'MXN' NOT NULL,
	"locale" text DEFAULT 'es-MX' NOT NULL,
	"tax_rate" double precision DEFAULT 16 NOT NULL,
	"tax_label" text DEFAULT 'IVA' NOT NULL,
	"apply_tax_default" boolean DEFAULT true NOT NULL,
	"quote_prefix" text DEFAULT 'COT' NOT NULL,
	"validity_days" integer DEFAULT 15 NOT NULL,
	"terms" text,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "sync_state" (
	"id" integer PRIMARY KEY,
	"revision" integer DEFAULT 0 NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
