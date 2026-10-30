import { readFile } from "node:fs/promises";
import { config } from "dotenv";
import { neon } from "@neondatabase/serverless";

config({ path: ".env.local", quiet: true });
if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required.");
try {
  const sql = neon(process.env.DATABASE_URL);
  await sql.query(
    await readFile(
      new URL("../migrations/0003_products.sql", import.meta.url),
      "utf8",
    ),
  );
  console.log(
    "Product storage is ready. Existing products and content were preserved.",
  );
} catch {
  console.error(
    "Could not create product storage. Check database connectivity and permissions.",
  );
  process.exitCode = 1;
}
