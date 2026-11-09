import "server-only";
import { eq } from "drizzle-orm";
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

export async function getPublicProducts() {
  if (!db) return initialProducts.items;
  try {
    return (await getProductsRecord()).items;
  } catch (error) {
    console.error("[Products] Could not load saved products", error);
    return initialProducts.items;
  }
}
