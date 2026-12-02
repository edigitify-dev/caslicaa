import "server-only";
import { cache } from "react";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { withDatabaseReadRetry } from "@/db/read-retry";
import { productCatalogs } from "@/db/schema";
import { initialProducts, type ProductsRecord } from "@/lib/products-shared";

export async function getProductsRecord(): Promise<ProductsRecord> {
  const database = db;
  if (!database) throw new Error("Database is not configured.");
  const [record] = await withDatabaseReadRetry(async () =>
    database
      .select()
      .from(productCatalogs)
      .where(eq(productCatalogs.id, "main"))
      .limit(1),
  );
  return record
    ? { items: record.items, revision: record.revision }
    : initialProducts;
}

// Share a single read between the page, layout, and CMS in this render only.
export const getPublicProducts = cache(async function getPublicProducts() {
  if (!db) return initialProducts.items;
  try {
    return (await getProductsRecord()).items;
  } catch (error) {
    console.error("[Products] Could not load saved products", error);
    return initialProducts.items;
  }
});
