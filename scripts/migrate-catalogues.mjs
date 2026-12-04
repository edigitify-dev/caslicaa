import { readFile } from "node:fs/promises";
import { config } from "dotenv";
import { neon } from "@neondatabase/serverless";

config({ path: ".env.local", quiet: true });
if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required.");
const sql = neon(process.env.DATABASE_URL);
const migration = (
  await Promise.all(
    [
      "0007_catalogue_downloads.sql",
      "0008_catalogue_email_verification.sql",
      "0009_product_catalogue_variants.sql",
      "0010_catalogue_delivery_and_export.sql",
    ].map((name) =>
      readFile(new URL(`../migrations/${name}`, import.meta.url), "utf8"),
    ),
  )
).join("\n");
await sql.transaction(
  migration
    .split(";")
    .map((statement) => statement.trim())
    .filter(Boolean)
    .map((statement) => sql.query(statement)),
);

const columns = await sql.query(
  `SELECT table_name, column_name
   FROM information_schema.columns
   WHERE table_schema = current_schema()
     AND ((table_name = 'catalogue_files' AND column_name IN ('id', 'product_id', 'label', 'specifications', 'object_key', 'filename'))
       OR (table_name = 'catalogue_requests' AND column_name IN ('catalogue_id', 'catalogue_label', 'catalogue_specifications', 'whatsapp_consent', 'customer_email_delivery_status', 'whatsapp_delivery_status', 'sales_email_delivery_status')))`,
);
const present = new Set(
  columns.map(({ table_name, column_name }) => `${table_name}.${column_name}`),
);
const required = [
  "catalogue_files.id",
  "catalogue_files.product_id",
  "catalogue_files.label",
  "catalogue_files.specifications",
  "catalogue_files.object_key",
  "catalogue_files.filename",
  "catalogue_requests.catalogue_id",
  "catalogue_requests.catalogue_label",
  "catalogue_requests.catalogue_specifications",
  "catalogue_requests.whatsapp_consent",
  "catalogue_requests.customer_email_delivery_status",
  "catalogue_requests.whatsapp_delivery_status",
  "catalogue_requests.sales_email_delivery_status",
];
const missing = required.filter((column) => !present.has(column));
if (missing.length)
  throw new Error(
    `Catalogue migration verification failed: ${missing.join(", ")}`,
  );

console.log("Catalogue file, variant, and download request storage is ready.");
