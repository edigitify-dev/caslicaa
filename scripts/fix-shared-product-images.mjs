import { config } from "dotenv";
import { neon } from "@neondatabase/serverless";

config({ path: ".env.local", quiet: true });

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is required.");
}

const replacements = new Map([
  [
    "refrigerant-dehumidifier",
    { from: "/products/1 (1).png", to: "/product/IMG_1149.png" },
  ],
  [
    "steam-humidifier",
    { from: "/products/2 (1).png", to: "/product/IMG_1156.png" },
  ],
  [
    "ultrasonic-humidifier",
    { from: "/products/2 (1).png", to: "/product/IMG_1190.png" },
  ],
]);

const sql = neon(process.env.DATABASE_URL);
const [record] = await sql`
  SELECT items, revision
  FROM product_catalogs
  WHERE id = 'main'
  LIMIT 1
`;

if (!record) {
  console.log("No saved product catalog found; defaults are already updated.");
  process.exit(0);
}

const changedIds = [];
const items = record.items.map((product) => {
  const replacement = replacements.get(product.id);
  if (!replacement || product.mainImage !== replacement.from) return product;

  changedIds.push(product.id);
  return {
    ...product,
    mainImage: replacement.to,
    gallery: Array.isArray(product.gallery)
      ? product.gallery.filter((image) => image.url !== replacement.from)
      : product.gallery,
  };
});

if (!changedIds.length) {
  console.log("No legacy shared product image defaults remain.");
  process.exit(0);
}

const [saved] = await sql`
  UPDATE product_catalogs
  SET items = ${JSON.stringify(items)}::json,
      revision = revision + 1,
      updated_at = NOW()
  WHERE id = 'main' AND revision = ${record.revision}
  RETURNING revision
`;

if (!saved) {
  throw new Error("The product catalog changed during migration. Run again.");
}

console.log(
  `Updated legacy image defaults for: ${changedIds.join(", ")}. Catalog revision: ${saved.revision}.`,
);
