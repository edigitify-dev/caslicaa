import {
  galleryCategories,
  type GalleryCategory,
  galleryItems,
  type GalleryItem,
} from "@/config/gallery";

export type ManagedGalleryItem = GalleryItem & { id: string };
export type GalleryRecord = {
  items: ManagedGalleryItem[];
  categories: GalleryCategory[];
  revision: number;
};

export const initialGallery: GalleryRecord = {
  items: galleryItems.map((item, index) => ({
    ...item,
    id: `original-${index + 1}`,
  })),
  categories: galleryCategories,
  revision: 0,
};

export function createGalleryCategorySlug(label: string) {
  return label
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

export function parseGalleryRecord(value: unknown): GalleryRecord {
  if (!value || typeof value !== "object")
    throw new Error("Invalid gallery data.");
  const { items, categories, revision } = value as Record<string, unknown>;
  if (!Number.isSafeInteger(revision) || (revision as number) < 0)
    throw new Error("Invalid gallery revision.");
  if (!Array.isArray(items) || items.length > 500)
    throw new Error("The gallery can contain up to 500 items.");

  const submittedCategories = categories ?? galleryCategories;
  if (!Array.isArray(submittedCategories) || submittedCategories.length > 100)
    throw new Error("The gallery can contain up to 100 categories.");
  const categorySlugs = new Set<string>();
  const parsedCategories = submittedCategories.map((value: unknown) => {
    if (!value || typeof value !== "object" || Array.isArray(value))
      throw new Error("Invalid gallery category.");
    const category = value as Record<string, unknown>;
    const slug = typeof category.slug === "string" ? category.slug.trim() : "";
    const label =
      typeof category.label === "string" ? category.label.trim() : "";
    if (
      slug === "all" ||
      !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) ||
      slug.length > 100
    )
      throw new Error("Each gallery category needs a valid slug.");
    if (!label || label.length > 80)
      throw new Error(
        "Each gallery category needs a name under 80 characters.",
      );
    if (categorySlugs.has(slug))
      throw new Error("Gallery category names must be unique.");
    categorySlugs.add(slug);
    return { slug, label };
  });
  const mergedCategories = [
    ...galleryCategories,
    ...parsedCategories.filter(
      (category) =>
        !galleryCategories.some((entry) => entry.slug === category.slug),
    ),
  ];
  if (mergedCategories.length > 100)
    throw new Error("The gallery can contain up to 100 categories.");
  const categoryNames = new Set<string>();
  for (const category of mergedCategories) {
    const name = category.label.toLowerCase();
    if (categoryNames.has(name))
      throw new Error("Gallery category names must be unique.");
    categoryNames.add(name);
  }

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
    if (!mergedCategories.some((entry) => entry.slug === category))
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
  return {
    items: parsed,
    categories: mergedCategories,
    revision: revision as number,
  };
}
