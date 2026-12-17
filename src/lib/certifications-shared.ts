export type Certificate = {
  id: string;
  title: string;
  issuer: string;
  number: string;
  description: string;
  image: string;
  document: string;
  issuedOn: string;
  expiresOn: string;
  published: boolean;
};

export type CertificationsRecord = { items: Certificate[]; revision: number };

function text(value: unknown, label: string, max: number, required = false) {
  if (typeof value !== "string") throw new Error(`Invalid ${label}.`);
  const result = value.trim();
  if ((required && !result) || result.length > max)
    throw new Error(
      `${label} ${required ? "is required and " : ""}must be under ${max + 1} characters.`,
    );
  return result;
}

function asset(value: unknown, label: string) {
  const result = text(value, label, 2048);
  if (!result) return "";
  if (!/[\\\s]/.test(result)) {
    if (result.startsWith("/") && !result.startsWith("//")) return result;
    try {
      const url = new URL(result);
      if (url.protocol === "https:" && !url.username && !url.password)
        return result;
    } catch {
      // Return a useful validation message for incomplete URLs too.
    }
  }
  throw new Error(`${label} must be a local path or an HTTPS URL.`);
}

function date(value: unknown, label: string) {
  const result = text(value, label, 10);
  if (!result) return "";
  if (/^\d{4}-\d{2}-\d{2}$/.test(result)) {
    const parsed = new Date(`${result}T00:00:00Z`);
    if (
      !Number.isNaN(parsed.getTime()) &&
      parsed.toISOString().slice(0, 10) === result
    )
      return result;
  }
  throw new Error(`${label} must be a valid date.`);
}

export function parseCertificationsRecord(
  value: unknown,
): CertificationsRecord {
  if (!value || typeof value !== "object" || Array.isArray(value))
    throw new Error("Invalid certificate data.");
  const record = value as Record<string, unknown>;
  if (!Number.isSafeInteger(record.revision) || (record.revision as number) < 0)
    throw new Error("Invalid certificate revision.");
  if (!Array.isArray(record.items) || record.items.length > 200)
    throw new Error("You can add up to 200 certificates.");
  const ids = new Set<string>();
  const items = record.items.map((value: unknown): Certificate => {
    if (!value || typeof value !== "object" || Array.isArray(value))
      throw new Error("Invalid certificate.");
    const item = value as Record<string, unknown>;
    const id = text(item.id, "Certificate ID", 100, true);
    if (!/^[a-zA-Z0-9_-]+$/.test(id) || ids.has(id))
      throw new Error("Certificate IDs must be valid and unique.");
    ids.add(id);
    const image = asset(item.image, "Certificate image");
    const document = asset(item.document, "Certificate PDF");
    if (!image && !document)
      throw new Error("Upload a certificate image or PDF before saving.");
    const issuedOn = date(item.issuedOn, "Issue date");
    const expiresOn = date(item.expiresOn, "Expiry date");
    if (issuedOn && expiresOn && expiresOn < issuedOn)
      throw new Error("Expiry date cannot be earlier than the issue date.");
    if (typeof item.published !== "boolean")
      throw new Error("Choose a certificate publication status.");
    return {
      id,
      title: text(item.title, "Certificate title", 180, true),
      issuer: text(item.issuer, "Issuing organization", 180),
      number: text(item.number, "Certificate number", 120),
      description: text(item.description, "Description", 1500),
      image,
      document,
      issuedOn,
      expiresOn,
      published: item.published,
    };
  });
  return { items, revision: record.revision as number };
}

export function publishedCertificates(record: CertificationsRecord) {
  return record.items.filter((item) => item.published);
}

export function certificateDate(value: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${value}T00:00:00Z`));
}
