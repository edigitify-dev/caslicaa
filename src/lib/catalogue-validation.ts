export class CatalogueError extends Error {
  constructor(
    message: string,
    public status = 400,
  ) {
    super(message);
  }
}

export function parseCatalogueContact(body: Record<string, unknown>) {
  function text(key: string, max: number) {
    const value = body[key];
    if (
      typeof value !== "string" ||
      !value.trim() ||
      value.trim().length > max ||
      /[\x00-\x1f]/.test(value)
    )
      throw new CatalogueError(`Enter a valid ${key}.`);
    return value.trim();
  }
  const name = text("name", 150);
  const company = text("company", 200);
  const email = text("email", 254).toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    throw new CatalogueError("Enter a valid email address.");
  const suppliedPhone = text("phone", 20).replace(/[\s().-]/g, "");
  let phone: string;
  if (/^\d{10}$/.test(suppliedPhone)) {
    // The download form historically accepted Indian 10-digit mobile numbers.
    phone = `+91${suppliedPhone}`;
  } else if (/^\+?[1-9]\d{7,14}$/.test(suppliedPhone)) {
    phone = suppliedPhone.startsWith("+") ? suppliedPhone : `+${suppliedPhone}`;
  } else {
    throw new CatalogueError(
      "Enter a valid WhatsApp number with country code, or a 10-digit Indian mobile number.",
    );
  }
  if (body.consent !== true)
    throw new CatalogueError("Please agree to the catalogue request terms.");
  if (body.whatsappConsent !== true)
    throw new CatalogueError(
      "Please consent to receive the catalogue by WhatsApp.",
    );
  return { name, company, email, phone, whatsappConsent: true };
}

export function parseCatalogueToken(value: unknown) {
  if (typeof value !== "string" || !/^[a-f0-9]{64}$/.test(value))
    throw new CatalogueError("Start a new catalogue request.", 401);
  return value;
}

export function catalogueFilename(name: string) {
  return `${
    name
      .replace(/\.pdf$/i, "")
      .replace(/[^a-zA-Z0-9_-]+/g, "-")
      .slice(0, 110) || "catalogue"
  }.pdf`;
}

export function assertCatalogueGrant(
  grant:
    | {
        productId: string;
        expiresAt: Date;
        downloadedAt: Date | null;
        emailVerifiedAt: Date | null;
      }
    | undefined,
  productId: string,
  now = new Date(),
) {
  if (
    !grant ||
    grant.productId !== productId ||
    !grant.emailVerifiedAt ||
    grant.downloadedAt ||
    grant.expiresAt <= now
  )
    throw new CatalogueError(
      "Verify your email before downloading. Verified requests expire after five minutes and can be used once.",
      401,
    );
}
