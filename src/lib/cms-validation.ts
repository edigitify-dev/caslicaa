import { type ContentValues, type WebsitePage } from "@/lib/cms-shared";

export function isSafeContentUrl(value: string, image = false) {
  if (!value || /[\u0000-\u0020\u007f\\]/.test(value.replace(/ /g, "")))
    return false;
  if (value.startsWith("/") && !value.startsWith("//")) return true;
  if (
    !image &&
    (/^#[\w-]*$/.test(value) || /^(mailto:|tel:)[^\s]+$/i.test(value))
  )
    return true;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password;
  } catch {
    return false;
  }
}

export function validatePageValues(
  page: WebsitePage,
  input: unknown,
): ContentValues {
  if (!input || typeof input !== "object" || Array.isArray(input))
    throw new Error("Page content must be a set of fields.");
  const fields = new Map(page.fields.map((field) => [field.key, field]));
  const result: ContentValues = {};
  for (const [key, value] of Object.entries(input)) {
    const field = fields.get(key);
    if (!field)
      throw new Error(
        "This page contains an unknown content field. Reload the editor.",
      );
    if (typeof value !== "string" || value.length > 20000)
      throw new Error("Each field must contain text under 20,000 characters.");
    if (
      field.kind !== "text" &&
      !isSafeContentUrl(value, field.kind === "image")
    )
      throw new Error(
        `${field.label}: use a website path or a valid HTTPS URL.`,
      );
    if (value !== field.defaultValue) result[key] = value;
  }
  return result;
}
