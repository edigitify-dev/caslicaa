import { readFile } from "node:fs/promises";
import { config } from "dotenv";
import { neon } from "@neondatabase/serverless";

config({ path: ".env.local", quiet: true });
if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required.");
const sql = neon(process.env.DATABASE_URL);
const migration = await readFile(
  new URL("../migrations/0002_gallery.sql", import.meta.url),
  "utf8",
);
const categoriesMigration = await readFile(
  new URL("../migrations/0011_gallery_categories.sql", import.meta.url),
  "utf8",
);
try {
  await sql.query(migration);
  await sql.query(categoriesMigration);
  console.log(
    "Gallery storage is ready. Existing photos and content were preserved.",
  );
} catch {
  console.error(
    "Could not create gallery storage. Check database connectivity and permissions.",
  );
  process.exitCode = 1;
}
