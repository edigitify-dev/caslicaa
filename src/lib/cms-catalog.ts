import type { ProductDetail } from "@/config/products";
import { caseStudyCardTitle } from "@/lib/case-studies-shared";
import {
  contentKey,
  normalizeContent,
  productTextContentKey,
  type ContentKind,
  type WebsitePage,
} from "@/lib/cms-shared";

// Database content can change without rebuilding the source manifest.
export function withProductFields(
  page: WebsitePage,
  products: ProductDetail[],
): WebsitePage {
  const detail = page.path.startsWith("/products/");
  if (!detail && !["home", "about", "products", "shared"].includes(page.id))
    return page;
  // Homepage product images are managed by the product editor. Drop legacy
  // image fields so the visual editor cannot publish conflicting overrides.
  const fields = new Map(
    page.fields
      .filter(
        (field) =>
          !(
            page.id === "home" &&
            field.group === "Products" &&
            field.kind === "image"
          ),
      )
      .map((field) => [field.key, field]),
  );
  function add(
    value: string,
    label: string,
    kind: ContentKind = "text",
    key = contentKey(value, kind),
  ) {
    if (!value.trim()) return;
    fields.set(key, {
      key,
      label,
      kind,
      group: "Products",
      defaultValue: normalizeContent(value),
    });
  }
  function flatten(value: unknown, label: string) {
    if (["id", "slug", "objectPosition"].includes(label)) return;
    if (typeof value === "string") {
      add(
        value,
        label,
        /image|^url$/i.test(label)
          ? "image"
          : label === "href"
            ? "link"
            : "text",
      );
    } else if (Array.isArray(value)) {
      value.forEach((entry) => flatten(entry, label));
    } else if (value && typeof value === "object") {
      Object.entries(value).forEach(([key, entry]) => flatten(entry, key));
    }
  }
  for (const product of products) {
    add(product.title, `${product.title} title`);
    add(product.description, `${product.title} description`);
    add(product.subtitle, `${product.title} subtitle`);
    add(product.category, `${product.title} category`);
    if (page.id !== "home")
      add(product.mainImage, `${product.title} image`, "image");
    add(`/products/${product.slug}`, `${product.title} link`, "link");
    if (page.id === "home") {
      add(
        product.title,
        `${product.title} card heading`,
        "text",
        productTextContentKey(product.slug, "heading"),
      );
      add(
        product.description,
        `${product.title} card paragraph`,
        "text",
        productTextContentKey(product.slug, "paragraph"),
      );
    }
    if (page.path === `/products/${product.slug}`)
      flatten(product, "Product details");
  }
  return { ...page, fields: [...fields.values()] };
}

export function buildWebsitePageDefinitions(
  manifest: WebsitePage[],
  products: ProductDetail[],
) {
  const pages = manifest.filter(
    (page) =>
      !page.path.startsWith("/products/") ||
      products.some((product) => page.path === `/products/${product.slug}`),
  );
  const template = manifest.find((page) => page.category === "Product pages");
  if (template) {
    for (const product of products) {
      if (pages.some((page) => page.path === `/products/${product.slug}`))
        continue;
      pages.push({
        ...template,
        id: `products-${product.slug}`,
        title: product.title,
        path: `/products/${product.slug}`,
        description: `Manage the content and imagery for ${product.title}.`,
        image: product.mainImage,
        fields: template.fields.filter(
          (field) => !["Product Details", "Products"].includes(field.group),
        ),
      });
    }
  }
  return pages.map((page) => {
    const product = products.find(
      (product) => page.path === `/products/${product.slug}`,
    );
    return withProductFields(
      product
        ? { ...page, title: product.title, image: product.mainImage }
        : page,
      products,
    );
  });
}

export function withCollectionFields(
  page: WebsitePage,
  items: unknown[],
  route?: string,
): WebsitePage {
  const fields = new Map(page.fields.map((field) => [field.key, field]));
  function add(value: string, label: string, kind: ContentKind = "text") {
    if (!value.trim()) return;
    const key = contentKey(value, kind);
    fields.set(key, {
      key,
      label,
      kind,
      group: "Collection content",
      defaultValue: normalizeContent(value),
    });
  }
  function flatten(value: unknown, label: string) {
    if (
      ["id", "slug", "createdAt", "updatedAt", "revision", "icon"].includes(
        label,
      )
    )
      return;
    if (typeof value === "string")
      add(
        value,
        label,
        /image|avatar|^src$|^url$/i.test(label)
          ? "image"
          : label === "href"
            ? "link"
            : "text",
      );
    else if (Array.isArray(value))
      value.forEach((entry) => flatten(entry, label));
    else if (value && typeof value === "object")
      Object.entries(value).forEach(([key, entry]) => flatten(entry, key));
  }
  for (const item of items) {
    flatten(item, "Content");
    if (
      item &&
      typeof item === "object" &&
      "slug" in item &&
      typeof item.slug === "string" &&
      route
    )
      add(`${route}/${item.slug}`, "Detail page", "link");
    if (
      ["home", "case-studies"].includes(page.id) &&
      item &&
      typeof item === "object" &&
      "title" in item &&
      typeof item.title === "string"
    )
      add(
        page.id === "home"
          ? caseStudyCardTitle(item.title)
          : item.title.split(":")[0].trim(),
        "Case study heading",
      );
  }
  return { ...page, fields: [...fields.values()] };
}
