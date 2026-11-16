import { createHash } from "node:crypto";
import { readdir, readFile, stat, writeFile, rename } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { config } from "dotenv";
import {
  S3Client,
  HeadObjectCommand,
  PutObjectCommand,
} from "@aws-sdk/client-s3";

const root = fileURLToPath(new URL("../", import.meta.url));
const args = process.argv.slice(2);
const envIndex = args.indexOf("--env-file");
if (envIndex >= 0 && !args[envIndex + 1])
  throw new Error("--env-file needs a path");
config({
  path: envIndex >= 0 ? args[envIndex + 1] : path.join(root, ".env.local"),
  quiet: true,
});
const dryRun = args.includes("--dry-run");
const required = [
  "R2_ACCOUNT_ID",
  "R2_ACCESS_KEY_ID",
  "R2_SECRET_ACCESS_KEY",
  "R2_BUCKET_NAME",
  "R2_PUBLIC_URL",
];
for (const key of required) {
  if (
    !process.env[key] ||
    /your-|change-me|example\.com/.test(process.env[key])
  ) {
    throw new Error(`Configure ${key} before syncing site images.`);
  }
}
const publicUrl = new URL(process.env.R2_PUBLIC_URL);
if (
  publicUrl.protocol !== "https:" ||
  publicUrl.username ||
  publicUrl.password ||
  publicUrl.search ||
  publicUrl.hash
) {
  throw new Error(
    "R2_PUBLIC_URL must be a public HTTPS base URL without credentials or query parameters.",
  );
}
const baseUrl = publicUrl.href.replace(/\/$/, "");
const contentTypes = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".gif": "image/gif",
  ".avif": "image/avif",
};
const sourceDir = path.join(root, "assets/images");
// First migration reads public/. Subsequent syncs read the authoring directory.
const directory = await stat(sourceDir).then(
  () => sourceDir,
  (error) => {
    if (error.code !== "ENOENT") throw error;
    return path.join(root, "public");
  },
);
const files = (await readdir(directory, { recursive: true }))
  .filter((file) => contentTypes[path.extname(file).toLowerCase()])
  .sort();
if (!files.length)
  throw new Error("No site images found; refusing to replace the manifest.");
const client = new S3Client({
  region: "auto",
  endpoint: `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY_ID,
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY,
  },
});
const assets = {};
let index = 0;
let uploaded = 0;
let bytes = 0;
try {
  await Promise.all(
    Array.from({ length: 4 }, async () => {
      while (index < files.length) {
        const file = files[index++];
        const body = await readFile(path.join(directory, file));
        const digest = createHash("sha256").update(body).digest("hex");
        const extension = path.extname(file).toLowerCase();
        const key = `site-assets/casilica/${digest}${extension}`;
        const url = `${baseUrl}/${key}`;
        const contentType = contentTypes[extension];
        if (!dryRun) {
          let exists = false;
          try {
            const existing = await client.send(
              new HeadObjectCommand({
                Bucket: process.env.R2_BUCKET_NAME,
                Key: key,
              }),
            );
            if (
              existing.ContentLength !== body.length ||
              existing.Metadata?.sha256 !== digest
            ) {
              throw new Error(
                `Existing immutable object failed verification: ${file}`,
              );
            }
            exists = true;
          } catch (error) {
            if (error.$metadata?.httpStatusCode !== 404) throw error;
          }
          if (!exists) {
            await client.send(
              new PutObjectCommand({
                Bucket: process.env.R2_BUCKET_NAME,
                Key: key,
                Body: body,
                ContentType: contentType,
                CacheControl: "public, max-age=31536000, immutable",
                Metadata: { sha256: digest },
              }),
            );
            uploaded++;
          }
          // Verify the public origin, including exact bytes, before publishing URLs.
          const response = await fetch(url, {
            signal: AbortSignal.timeout(30000),
          });
          if (
            !response.ok ||
            !response.headers.get("content-type")?.startsWith(contentType)
          ) {
            throw new Error(
              `Public R2 delivery failed for ${file}: HTTP ${response.status}`,
            );
          }
          const received = Buffer.from(await response.arrayBuffer());
          if (createHash("sha256").update(received).digest("hex") !== digest) {
            throw new Error(`Public R2 checksum mismatch: ${file}`);
          }
        }
        assets[`/${file.split(path.sep).join("/")}`] = url;
        bytes += body.length;
      }
    }),
  );
  if (!dryRun) {
    const manifest = path.join(root, "src/config/r2-assets.json");
    const sorted = Object.fromEntries(
      Object.entries(assets).sort(([a], [b]) => a.localeCompare(b)),
    );
    const temporary = `${manifest}.tmp`;
    await writeFile(
      temporary,
      `${JSON.stringify({ assets: sorted }, null, 2)}\n`,
    );
    await rename(temporary, manifest);
  }
  console.log(
    `${dryRun ? "Planned" : "Verified"} ${files.length} images (${(bytes / 1024 / 1024).toFixed(2)} MiB); ${uploaded} new R2 objects.`,
  );
} finally {
  client.destroy();
}
