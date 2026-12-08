import {
  galleryCategories,
  galleryItems,
  type GalleryItem,
} from "@/config/gallery";

export type ManagedGalleryItem = GalleryItem & { id: string };
export type GalleryRecord = { items: ManagedGalleryItem[]; revision: number };

export const initialGallery: GalleryRecord = {
  items: galleryItems.map((item, index) => ({
    ...item,
    id: `original-${index + 1}`,
  })),
  revision: 0,
};

export function parseGalleryRecord(value: unknown): GalleryRecord {
  if (!value || typeof value !== "object")
    throw new Error("Invalid gallery data.");
  const { items, revision } = value as Record<string, unknown>;
  if (!Number.isSafeInteger(revision) || (revision as number) < 0)
    throw new Error("Invalid gallery revision.");
  if (!Array.isArray(items) || items.length > 500)
    throw new Error("The gallery can contain up to 500 items.");

  const ids = new Set<string>();
  const parsed = items.map((value: unknown): ManagedGalleryItem => {
    if (!value || typeof value !== "object")
      throw new Error("Invalid gallery item.");
    const item = value as Record<string, unknown>;
    function field(key: string, max: number, required = true) {
      const value = item[key];
      if (value === undefined && !required) return "";
      if (
        typeof value !== "string" ||
        value.trim().length > max ||
        (required && !value.trim())
      )
        throw new Error(
          `Each gallery item needs a valid ${key === "caption" ? "title" : key} (max ${max} characters).`,
        );
      return value.trim();
    }
    const id = field("id", 100);
    if (ids.has(id)) throw new Error("Gallery item IDs must be unique.");
    ids.add(id);
    const caption = field("caption", 250);
    const src = field("src", 2048);
    if (/\s|\\/.test(src) || !(src.startsWith("/") && !src.startsWith("//"))) {
      try {
        const url = new URL(src);
        if (
          url.protocol !== "https:" ||
          url.username ||
          url.password ||
          /\s|\\/.test(src)
        )
          throw new Error();
      } catch {
        throw new Error("Use a local media path or an HTTPS media URL.");
      }
    }
    const category = field("category", 100);
    if (!galleryCategories.some((entry) => entry.slug === category))
      throw new Error("Choose a valid gallery category.");
    if (
      item.mediaType !== undefined &&
      item.mediaType !== "image" &&
      item.mediaType !== "video"
    )
      throw new Error("Choose image or video as the media type.");
    if (item.featured !== undefined && typeof item.featured !== "boolean")
      throw new Error("Invalid featured setting.");
    return {
      id,
      mediaType: item.mediaType === "video" ? "video" : "image",
      src,
      caption,
      category,
      alt: field("alt", 500, false) || caption,
      subtitle: field("subtitle", 250, false),
      featured: item.featured === true,
    };
  });
  return { items: parsed, revision: revision as number };
}
