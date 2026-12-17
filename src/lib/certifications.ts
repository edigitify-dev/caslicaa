import "server-only";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { certificationCollections } from "@/db/schema";
import {
  publishedCertificates,
  type CertificationsRecord,
} from "./certifications-shared";

export async function getCertificationsRecord(): Promise<CertificationsRecord> {
  if (!db) throw new Error("Database is not configured.");
  const [record] = await db
    .select()
    .from(certificationCollections)
    .where(eq(certificationCollections.id, "main"))
    .limit(1);
  return record
    ? { items: record.items, revision: record.revision }
    : { items: [], revision: 0 };
}

export async function getPublicCertifications() {
  if (!db) return [];
  try {
    return publishedCertificates(await getCertificationsRecord());
  } catch {
    console.error("[Certifications] Certificate storage is unavailable.");
    return [];
  }
}
