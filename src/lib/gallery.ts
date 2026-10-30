import "server-only";

import { eq } from "drizzle-orm";
import { db } from "@/db";
import { galleryCollections } from "@/db/schema";
import { initialGallery, type GalleryRecord } from "@/lib/gallery-shared";

export async function getGalleryRecord(): Promise<GalleryRecord> {
  if (!db) throw new Error("Database is not configured.");
  const [record] = await db
    .select()
    .from(galleryCollections)
    .where(eq(galleryCollections.id, "main"))
    .limit(1);
  return record
    ? { items: record.items, revision: record.revision }
    : initialGallery;
}

export async function getPublicGallery() {
  if (!db) return initialGallery.items;
  try {
    return (await getGalleryRecord()).items;
  } catch (error) {
    console.error("[Gallery] Could not load saved photos", error);
    return initialGallery.items;
  }
}
