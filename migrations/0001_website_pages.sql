CREATE TABLE IF NOT EXISTS "website_pages" (
  "id" varchar(255) PRIMARY KEY,
  "draft" json NOT NULL DEFAULT '{}',
  "published" json NOT NULL DEFAULT '{}',
  "revision" integer NOT NULL DEFAULT 0,
  "updated_at" timestamp NOT NULL DEFAULT now(),
  "published_at" timestamp
);
