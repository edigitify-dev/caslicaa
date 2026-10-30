import "server-only";
import { eq } from "drizzle-orm";
import { unstable_cache } from "next/cache";
import { db } from "@/db";
import { productCatalogs } from "@/db/schema";
import { initialProducts, type ProductsRecord } from "@/lib/products-shared";

export async function getProductsRecord(): Promise<ProductsRecord> {
  if (!db) throw new Error("Database is not configured.");
  const [record] = await db
    .select()
    .from(productCatalogs)
    .where(eq(productCatalogs.id, "main"))
    .limit(1);
  return record
    ? { items: record.items, revision: record.revision }
    : initialProducts;
}

const getCachedProducts = unstable_cache(
  async () => (await getProductsRecord()).items,
  ["public-product-catalog"],
  { tags: ["product-catalog"], revalidate: 300 },
);

export async function getPublicProducts() {
  if (!db) return initialProducts.items;
  try {
    return await getCachedProducts();
  } catch (error) {
    console.error("[Products] Could not load saved products", error);
    return initialProducts.items;
  }
}
