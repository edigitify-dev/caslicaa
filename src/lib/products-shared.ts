import { detailedProducts, type ProductDetail } from "@/config/products";

export type ManagedProduct = ProductDetail & { id: string };
export type ProductsRecord = { items: ManagedProduct[]; revision: number };
export type CatalogProduct = Pick<
  ProductDetail,
  "slug" | "title" | "category" | "description"
> & { image: string };

export const initialProducts: ProductsRecord = {
  items: detailedProducts.map((product) => ({ ...product, id: product.slug })),
  revision: 0,
};

export function toCatalogProducts(items: ProductDetail[]): CatalogProduct[] {
  return items.map(({ slug, title, category, description, mainImage }) => ({
    slug,
    title,
    category,
    description,
    image: mainImage,
  }));
}

export function productSlug(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function object(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== "object" || Array.isArray(value))
    throw new Error("Invalid product data.");
  return value as Record<string, unknown>;
}

function text(
  item: Record<string, unknown>,
  key: string,
  max: number,
  required = false,
) {
  const value = item[key] ?? "";
  if (
    typeof value !== "string" ||
    value.trim().length > max ||
    (required && !value.trim())
  )
    throw new Error(`Enter a valid ${key} (up to ${max} characters).`);
  return value.trim();
}

function image(value: string) {
  // Existing public filenames include spaces; HTTPS uploads and URLs are also supported.
  if (
    value.startsWith("/") &&
    !value.startsWith("//") &&
    !/[\\\r\n\t]/.test(value)
  )
    return value;
  try {
    const url = new URL(value);
    if (
      url.protocol === "https:" &&
      !url.username &&
      !url.password &&
      !/[\s\\]/.test(value)
    )
      return value;
  } catch {
    /* Report a helpful validation error below. */
  }
  throw new Error("Use a local image path or an HTTPS image URL.");
}

function rows<T>(
  value: unknown,
  parse: (row: Record<string, unknown>) => T,
): T[] {
  if (value === undefined) return [];
  if (!Array.isArray(value) || value.length > 50)
    throw new Error("Each product section can contain up to 50 entries.");
  return value.map((row) => parse(object(row)));
}

export function parseProductsRecord(value: unknown): ProductsRecord {
  const record = object(value);
  if (!Number.isSafeInteger(record.revision) || (record.revision as number) < 0)
    throw new Error("Invalid product revision.");
  if (!Array.isArray(record.items) || record.items.length > 500)
    throw new Error("The catalog can contain up to 500 products.");
  const ids = new Set<string>();
  const slugs = new Set<string>();
  const items = record.items.map((value: unknown): ManagedProduct => {
    const item = object(value);
    const id = text(item, "id", 100, true);
    if (!/^[a-zA-Z0-9_-]+$/.test(id)) throw new Error("Invalid product ID.");
    const slug = text(item, "slug", 150, true);
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slug === "new")
      throw new Error(
        "Use a product URL with lowercase letters, numbers and hyphens.",
      );
    if (ids.has(id) || slugs.has(slug))
      throw new Error("Each product must have a unique ID and URL.");
    ids.add(id);
    slugs.add(slug);
    const title = text(item, "title", 250, true);
    if (text(item, "category", 100, true) === "Show All")
      throw new Error("Choose a category name other than Show All.");
    return {
      id,
      slug,
      title,
      category: text(item, "category", 100, true),
      modelSeries: text(item, "modelSeries", 250),
      dewPointRating: text(item, "dewPointRating", 500),
      subtitle: text(item, "subtitle", 1000),
      description: text(item, "description", 5000, true),
      seoTitle: text(item, "seoTitle", 250),
      seoDescription: text(item, "seoDescription", 500),
      overview: text(item, "overview", 20000),
      mainImage: image(text(item, "mainImage", 2048, true)),
      gallery: rows(item.gallery, (row) => ({
        url: image(text(row, "url", 2048, true)),
        alt: text(row, "alt", 500) || title,
        caption: text(row, "caption", 500),
      })),
      specifications: rows(item.specifications, (row) => ({
        label: text(row, "label", 250, true),
        value: text(row, "value", 1000, true),
      })),
      features: rows(item.features, (row) => ({
        title: text(row, "title", 250, true),
        description: text(row, "description", 5000, true),
      })),
      applications: rows(item.applications, (row) => {
        const href = text(row, "href", 2048, true);
        if (
          !href.startsWith("/") ||
          href.startsWith("//") ||
          /[\s\\]/.test(href)
        )
          throw new Error(
            "Application links must be paths within this website.",
          );
        return {
          title: text(row, "title", 250, true),
          href,
          image: image(text(row, "image", 2048, true)),
        };
      }),
    };
  });
  return { items, revision: record.revision as number };
}
