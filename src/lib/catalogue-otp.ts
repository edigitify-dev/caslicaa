import { createHmac, randomInt, timingSafeEqual } from "node:crypto";
import { CatalogueError } from "./catalogue-validation";

export const EMAIL_CODE_TTL_MS = 10 * 60 * 1000;
export const EMAIL_RESEND_SECONDS = 60;
export const EMAIL_MAX_SENDS = 3;
export const EMAIL_MAX_ATTEMPTS = 5;

export function generateCatalogueCode() {
  return randomInt(0, 1000000).toString().padStart(6, "0");
}

export function hashCatalogueCode(
  tokenHash: string,
  email: string,
  code: string,
  secret: string,
) {
  if (!secret)
    throw new CatalogueError(
      "Email verification is temporarily unavailable.",
      503,
    );
  return createHmac("sha256", secret)
    .update(JSON.stringify(["casilica-email-otp-v1", tokenHash, email, code]))
    .digest("hex");
}

export function matchesCatalogueCode(
  storedHash: string,
  tokenHash: string,
  email: string,
  code: string,
  secret: string,
) {
  if (!/^[a-f0-9]{64}$/.test(storedHash) || !/^\d{6}$/.test(code)) return false;
  return timingSafeEqual(
    Buffer.from(storedHash, "hex"),
    Buffer.from(hashCatalogueCode(tokenHash, email, code, secret), "hex"),
  );
}
