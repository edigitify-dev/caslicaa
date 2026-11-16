import { S3Client, DeleteObjectCommand } from "@aws-sdk/client-s3";
import { Upload } from "@aws-sdk/lib-storage";

const ACCOUNT_ID = process.env.R2_ACCOUNT_ID ?? "";
const ACCESS_KEY = process.env.R2_ACCESS_KEY_ID ?? "";
const SECRET_KEY = process.env.R2_SECRET_ACCESS_KEY ?? "";
const BUCKET = process.env.R2_BUCKET_NAME ?? "casilica";
const PUBLIC_URL = process.env.R2_PUBLIC_URL ?? "";

export const r2 = new S3Client({
  region: "auto",
  endpoint: `https://${ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: ACCESS_KEY,
    secretAccessKey: SECRET_KEY,
  },
});

/**
 * Upload a file buffer/stream to R2 and return its public URL.
 */
export async function uploadToR2(
  file: Buffer,
  key: string,
  contentType: string,
  contentDisposition?: string,
): Promise<string> {
  const upload = new Upload({
    client: r2,
    params: {
      Bucket: BUCKET,
      Key: key,
      Body: file,
      ContentType: contentType,
      ...(contentDisposition ? { ContentDisposition: contentDisposition } : {}),
    },
  });

  await upload.done();
  return `${PUBLIC_URL}/${key}`;
}

/**
 * Delete a file from R2 by its key.
 */
export async function deleteFromR2(key: string): Promise<void> {
  await r2.send(
    new DeleteObjectCommand({
      Bucket: BUCKET,
      Key: key,
    })
  );
}

/**
 * Extract the R2 key from a public URL.
 */
export function r2KeyFromUrl(url: string): string | null {
  if (!PUBLIC_URL || !url.startsWith(PUBLIC_URL)) return null;
  return url.replace(`${PUBLIC_URL}/`, "");
}
