import {
  createCipheriv,
  createDecipheriv,
  createHash,
  randomBytes,
} from "node:crypto";

const MAGIC = Buffer.from("CASILICA-CATALOGUE-V1\0");
const IV_LENGTH = 12;
const TAG_LENGTH = 16;

function encryptionKey(secret: string) {
  if (!secret) throw new Error("Catalogue encryption secret is missing.");
  return createHash("sha256")
    .update("casilica/catalogue-storage/v1\0")
    .update(secret)
    .digest();
}

/** Public R2 objects contain ciphertext, never a directly downloadable PDF. */
export function encryptCatalogue(pdf: Buffer, secret: string) {
  const iv = randomBytes(IV_LENGTH);
  const cipher = createCipheriv("aes-256-gcm", encryptionKey(secret), iv);
  cipher.setAAD(MAGIC);
  const encrypted = Buffer.concat([cipher.update(pdf), cipher.final()]);
  return Buffer.concat([MAGIC, iv, cipher.getAuthTag(), encrypted]);
}

export function decryptCatalogue(body: Uint8Array, secret: string) {
  const data = Buffer.from(body);
  const headerLength = MAGIC.length + IV_LENGTH + TAG_LENGTH;
  if (
    data.length < headerLength ||
    !data.subarray(0, MAGIC.length).equals(MAGIC)
  )
    throw new Error("Invalid encrypted catalogue.");
  const iv = data.subarray(MAGIC.length, MAGIC.length + IV_LENGTH);
  const tag = data.subarray(MAGIC.length + IV_LENGTH, headerLength);
  const decipher = createDecipheriv("aes-256-gcm", encryptionKey(secret), iv);
  decipher.setAAD(MAGIC);
  decipher.setAuthTag(tag);
  return Buffer.concat([
    decipher.update(data.subarray(headerLength)),
    decipher.final(),
  ]);
}
