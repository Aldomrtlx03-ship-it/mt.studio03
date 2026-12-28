CREATE TABLE "quote_photos" (
	"id" text PRIMARY KEY,
	"data" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "quotes" ADD COLUMN "design" jsonb;