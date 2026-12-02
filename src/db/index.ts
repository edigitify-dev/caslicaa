import { neon, neonConfig } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { createDatabaseFetch } from "./fetch";
import * as schema from "./schema";

const DATABASE_URL = process.env.DATABASE_URL;
neonConfig.fetchFunction = createDatabaseFetch();

// Return null if DATABASE_URL is not configured so public pages can fall
// back to the static config files without crashing.
function createDb() {
  if (!DATABASE_URL) return null;
  const sql = neon(DATABASE_URL);
  return drizzle(sql, { schema });
}

export const db = createDb();
export { schema };
