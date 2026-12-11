import "server-only";

import { eq } from "drizzle-orm";
import { db } from "@/db";
import { galleryCategories } from "@/config/gallery";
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
    ? {
        items: record.items,
        categories: [
          ...galleryCategories,
          ...record.categories.filter(
            (category) =>
              !galleryCategories.some((item) => item.slug === category.slug),
          ),
        ],
        revision: record.revision,
      }
    : initialGallery;
}

export async function getPublicGallery() {
  if (!db) return initialGallery;
  try {
    return await getGalleryRecord();
  } catch (error) {
    console.error("[Gallery] Could not load saved media", error);
    return initialGallery;
  }
}
