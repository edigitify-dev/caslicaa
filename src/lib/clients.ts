import "server-only";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { clientLogoCollections } from "@/db/schema";
import {
  initialClientLogos,
  type ClientLogosRecord,
} from "@/lib/clients-shared";

export async function getClientLogosRecord(): Promise<ClientLogosRecord> {
  if (!db) throw new Error("Database is not configured.");
  const [record] = await db
    .select()
    .from(clientLogoCollections)
    .where(eq(clientLogoCollections.id, "main"))
    .limit(1);
  return record
    ? { items: record.items, revision: record.revision }
    : initialClientLogos;
}

export async function getPublicClientLogos() {
  if (!db) return initialClientLogos.items;
  try {
    return (await getClientLogosRecord()).items;
  } catch (error) {
    console.error("[Client logos] Could not load saved logos", error);
    return initialClientLogos.items;
  }
}
