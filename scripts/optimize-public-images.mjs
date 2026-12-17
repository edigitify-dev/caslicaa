import { readdir, readFile, stat, unlink, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import sharp from "sharp";

// Run explicitly after adding PNG assets. Existing CMS URLs keep working via
// the .png -> .webp fallback rewrite in next.config.mjs.
const authoringDir = fileURLToPath(
  new URL("../assets/images/", import.meta.url),
);
const imagesDir = await stat(authoringDir).then(
  () => authoringDir,
  (error) => {
    if (error.code !== "ENOENT") throw error;
    return fileURLToPath(new URL("../public/", import.meta.url));
  },
);
const files = (await readdir(imagesDir, { recursive: true }))
  .filter((file) => file.endsWith(".png"))
  .sort();
let before = 0;
let after = 0;
let converted = 0;

for (const file of files) {
  const source = path.join(imagesDir, file);
  const destination = source.replace(/\.png$/, ".webp");
  try {
    await stat(destination);
    throw new Error(`Refusing to overwrite existing image: ${destination}`);
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }

  const original = await readFile(source);
  const metadata = await sharp(original).metadata();
  // Preserve animation, embedded color profiles, and unusual bit depths.
  if (
    (metadata.pages ?? 1) > 1 ||
    metadata.hasProfile ||
    metadata.depth !== "uchar"
  ) {
    continue;
  }
  const optimized = await sharp(original)
    .rotate()
    .webp({ quality: 90, alphaQuality: 100, effort: 6 })
    .toBuffer();
  if (optimized.length >= original.length) continue;

  // Exclusive creation and write-before-delete keep failed runs recoverable.
  await writeFile(destination, optimized, { flag: "wx" });
  await unlink(source);
  before += original.length;
  after += optimized.length;
  converted++;
}

const mib = (bytes) => (bytes / 1024 / 1024).toFixed(2);
console.log(
  `Optimized ${converted} PNGs: ${mib(before)} MiB -> ${mib(after)} MiB; saved ${mib(before - after)} MiB.`,
);
