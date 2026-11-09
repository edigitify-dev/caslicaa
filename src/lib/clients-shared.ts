import { clientLogos, type ClientLogo } from "@/config/clients";

export type ManagedClientLogo = ClientLogo;
export type ClientLogosRecord = {
  items: ManagedClientLogo[];
  revision: number;
};

export const initialClientLogos: ClientLogosRecord = {
  items: clientLogos,
  revision: 0,
};

function parseImage(value: unknown) {
  if (typeof value !== "string" || !value.trim() || value.length > 2048)
    throw new Error("Choose a client logo image.");
  const image = value.trim();
  if (
    image.startsWith("/") &&
    !image.startsWith("//") &&
    !/[\\\r\n\t\s]/.test(image)
  )
    return image;
  try {
    const url = new URL(image);
    if (
      url.protocol === "https:" &&
      !url.username &&
      !url.password &&
      !/[\\\s]/.test(image)
    )
      return image;
  } catch {
    // Throw the same validation message for malformed and unsafe URLs.
  }
  throw new Error("Use a local image path or an HTTPS image URL.");
}

export function parseClientLogosRecord(value: unknown): ClientLogosRecord {
  if (!value || typeof value !== "object" || Array.isArray(value))
    throw new Error("Invalid client logo data.");
  const record = value as Record<string, unknown>;
  if (!Number.isSafeInteger(record.revision) || (record.revision as number) < 0)
    throw new Error("Invalid client logo revision.");
  if (!Array.isArray(record.items) || record.items.length > 500)
    throw new Error("The homepage can show up to 500 client logos.");

  const ids = new Set<string>();
  const items = record.items.map((value: unknown): ManagedClientLogo => {
    if (!value || typeof value !== "object" || Array.isArray(value))
      throw new Error("Invalid client logo.");
    const item = value as Record<string, unknown>;
    const id = typeof item.id === "string" ? item.id.trim() : "";
    const name = typeof item.name === "string" ? item.name.trim() : "";
    const alt = typeof item.alt === "string" ? item.alt.trim() : "";
    if (!/^[a-zA-Z0-9_-]{1,100}$/.test(id))
      throw new Error("Each client logo needs a valid ID.");
    if (ids.has(id)) throw new Error("Client logo IDs must be unique.");
    ids.add(id);
    if (!name || name.length > 150)
      throw new Error("Each client logo needs a name under 150 characters.");
    if (alt.length > 300)
      throw new Error("Logo descriptions must be under 300 characters.");
    return {
      id,
      name,
      image: parseImage(item.image),
      alt: alt || `${name} logo`,
    };
  });

  return { items, revision: record.revision as number };
}
