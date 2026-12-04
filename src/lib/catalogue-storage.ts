import "server-only";
import { GetObjectCommand, PutObjectCommand } from "@aws-sdk/client-s3";
import { r2 } from "./r2";
import { CatalogueError } from "./catalogue-validation";
import { decryptCatalogue, encryptCatalogue } from "./catalogue-crypto";

function catalogueStorage() {
  const bucket = process.env.R2_BUCKET_NAME || "casilica";
  if (
    !process.env.R2_ACCOUNT_ID ||
    !process.env.R2_ACCESS_KEY_ID ||
    !process.env.R2_SECRET_ACCESS_KEY
  )
    throw new CatalogueError("R2 catalogue storage is not configured.", 503);
  // Reuse the existing server-side R2 secret. Optional override permits future
  // credential rotation while retaining the original catalogue encryption key.
  return {
    bucket,
    secret:
      process.env.CATALOGUE_ENCRYPTION_SECRET ||
      process.env.R2_SECRET_ACCESS_KEY,
  };
}

export async function storeCatalogue(key: string, body: Buffer) {
  const { bucket, secret } = catalogueStorage();
  await r2.send(
    new PutObjectCommand({
      Bucket: bucket,
      Key: key,
      Body: encryptCatalogue(body, secret!),
      ContentType: "application/octet-stream",
      CacheControl: "private, no-store",
    }),
  );
}

export async function readCatalogue(key: string) {
  const { bucket, secret } = catalogueStorage();
  const file = await r2.send(
    new GetObjectCommand({ Bucket: bucket, Key: key }),
  );
  if (!file.Body) throw new CatalogueError("Catalogue is unavailable.", 503);
  return decryptCatalogue(await file.Body.transformToByteArray(), secret!);
}
