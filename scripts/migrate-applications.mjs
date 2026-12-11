import { readFile } from "node:fs/promises";
import { config } from "dotenv";
import { neon } from "@neondatabase/serverless";

config({ path: ".env.local", quiet: true });
if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required.");
try {
  const sql = neon(process.env.DATABASE_URL);
  const migration = await readFile(
    new URL("../migrations/0013_career_applications.sql", import.meta.url),
    "utf8",
  );
  await sql.transaction(
    migration
      .split(";")
      .map((statement) => statement.trim())
      .filter(Boolean)
      .map((statement) => sql.query(statement)),
  );
  console.log(
    "Career application and private CV storage is ready. Existing content was preserved.",
  );
} catch {
  console.error(
    "Could not create application storage. Check database connectivity and permissions.",
  );
  process.exitCode = 1;
}
