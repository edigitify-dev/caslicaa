import { readFile } from "node:fs/promises";
import { config } from "dotenv";
import { neon } from "@neondatabase/serverless";

config({ path: ".env.local", quiet: true });
if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required.");
const sql = neon(process.env.DATABASE_URL);
const migration = await readFile(
  new URL("../migrations/0006_content_revisions.sql", import.meta.url),
  "utf8",
);

try {
  for (const statement of migration.split(";").map((part) => part.trim()).filter(Boolean)) {
    await sql.query(statement);
  }
  console.log("Content revision checks are ready.");
} catch {
  console.error(
    "Could not add content revisions. Check database connectivity and permissions.",
  );
  process.exitCode = 1;
}
