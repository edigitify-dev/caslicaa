export type ContentValues = Record<string, string>;
export type ContentKind = "text" | "image" | "link";
export type ContentField = {
  key: string;
  label: string;
  group: string;
  kind: ContentKind;
  defaultValue: string;
};
export type WebsitePage = {
  id: string;
  title: string;
  path: string;
  category: string;
  description: string;
  image: string;
  fields: ContentField[];
  collection?: { title: string; href: string };
};
export type PageRecord = {
  draft: ContentValues;
  published: ContentValues;
  revision: number;
  updatedAt: string | null;
  publishedAt: string | null;
};

export function normalizeContent(value: string) {
  return value.replace(/\s+/g, " ").trim();
}

// The same original copy shares a field within a page (e.g. repeated CTAs).
export function contentKey(value: string, kind: ContentKind = "text") {
  let first = 2166136261;
  let second = 5381;
  for (const char of normalizeContent(value)) {
    first = Math.imul(first ^ char.charCodeAt(0), 16777619);
    second = Math.imul(second, 33) ^ char.charCodeAt(0);
  }
  return `${kind}-${(first >>> 0).toString(36)}${(second >>> 0).toString(36)}`;
}

export function productImageContentKey(slug: string) {
  return contentKey(`homepage-product-image:${slug}`, "image");
}

export function productTextContentKey(
  slug: string,
  field: "heading" | "paragraph",
) {
  return contentKey(`homepage-product-${field}:${slug}`, "text");
}

export function whatsappPhoneContentKey() {
  return contentKey("site-whatsapp-phone", "text");
}
