import { readFile } from "node:fs/promises";
import { config } from "dotenv";
import { neon } from "@neondatabase/serverless";

config({ path: ".env.local", quiet: true });
if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required.");

const sql = neon(process.env.DATABASE_URL);
await sql.query(
  await readFile(new URL("../migrations/0004_client_logos.sql", import.meta.url), "utf8"),
);
console.log("Client logo storage is ready.");
