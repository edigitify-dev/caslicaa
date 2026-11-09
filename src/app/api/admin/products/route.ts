import { NextRequest, NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { and, eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { productCatalogs } from "@/db/schema";
import { getSession } from "@/lib/auth";
import { getProductsRecord } from "@/lib/products";
import { initialProducts, parseProductsRecord } from "@/lib/products-shared";

export async function GET() {
  if (!(await getSession()))
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    return NextResponse.json(await getProductsRecord(), {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    console.error("[Products GET]", error);
    return NextResponse.json(
      { error: "Product storage is unavailable. Please try again later." },
      { status: 503 },
    );
  }
}

export async function PUT(request: NextRequest) {
  if (!(await getSession()))
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!db)
    return NextResponse.json(
      { error: "Product storage is unavailable." },
      { status: 503 },
    );
  let record;
  try {
    record = parseProductsRecord(await request.json());
  } catch (error) {
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Invalid product data.",
      },
      { status: 400 },
    );
  }
  try {
    const values = { items: record.items, updatedAt: new Date() };
    const [saved] =
      record.revision === 0
        ? await db
            .insert(productCatalogs)
            .values({ id: "main", ...values, revision: 1 })
            .onConflictDoUpdate({
              target: productCatalogs.id,
              set: {
                ...values,
                revision: sql`${productCatalogs.revision} + 1`,
              },
              setWhere: eq(productCatalogs.revision, record.revision),
            })
            .returning()
        : await db
            .update(productCatalogs)
            .set({ ...values, revision: sql`${productCatalogs.revision} + 1` })
            .where(
              and(
                eq(productCatalogs.id, "main"),
                eq(productCatalogs.revision, record.revision),
              ),
            )
            .returning();
    if (!saved)
      return NextResponse.json(
        {
          error:
            "Products changed in another session. Reload this page before saving again.",
        },
        { status: 409 },
      );
    revalidateTag("product-catalog", { expire: 0 });
    revalidatePath("/", "layout");
    return NextResponse.json({ items: saved.items, revision: saved.revision });
  } catch (error) {
    console.error("[Products PUT]", error);
    return NextResponse.json(
      { error: "Could not save products. Please try again." },
      { status: 500 },
    );
  }
}

export async function PATCH(request: NextRequest) {
  if (!(await getSession()))
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!db)
    return NextResponse.json(
      { error: "Product storage is unavailable." },
      { status: 503 },
    );

  let id: string;
  let revision: number;
  let create: boolean;
  let product: ReturnType<typeof parseProductsRecord>["items"][number];
  try {
    const body = await request.json();
    if (
      !body ||
      typeof body.id !== "string" ||
      typeof body.create !== "boolean" ||
      !Number.isSafeInteger(body.revision) ||
      body.revision < 0
    )
      throw new Error("Invalid product update.");
    id = body.id;
    create = body.create;
    revision = body.revision;
    const parsed = parseProductsRecord({ revision, items: [body.product] });
    product = parsed.items[0];
    if (product.id !== id) throw new Error("Product ID does not match.");
  } catch (error) {
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Invalid product data.",
      },
      { status: 400 },
    );
  }

  try {
    const [current] = await db
      .select()
      .from(productCatalogs)
      .where(eq(productCatalogs.id, "main"))
      .limit(1);
    const currentRecord = current
      ? { items: current.items, revision: current.revision }
      : initialProducts;
    if (currentRecord.revision !== revision)
      return NextResponse.json(
        {
          error:
            "Products changed in another session. Reload this page before saving again.",
        },
        { status: 409 },
      );

    const productIndex = currentRecord.items.findIndex(
      (item) => item.id === id,
    );
    const items = [...currentRecord.items];
    if (create) {
      if (productIndex !== -1)
        return NextResponse.json(
          { error: "This product already exists. Reload the product list." },
          { status: 409 },
        );
      items.push(product);
    } else {
      if (productIndex === -1)
        return NextResponse.json(
          { error: "Product not found. Reload the product list." },
          { status: 404 },
        );
      items[productIndex] = product;
    }
    const parsed = parseProductsRecord({ items, revision });
    const values = { items: parsed.items, updatedAt: new Date() };
    const [saved] =
      revision === 0
        ? await db
            .insert(productCatalogs)
            .values({ id: "main", ...values, revision: 1 })
            .onConflictDoUpdate({
              target: productCatalogs.id,
              set: {
                ...values,
                revision: sql`${productCatalogs.revision} + 1`,
              },
              setWhere: eq(productCatalogs.revision, revision),
            })
            .returning()
        : await db
            .update(productCatalogs)
            .set({ ...values, revision: sql`${productCatalogs.revision} + 1` })
            .where(
              and(
                eq(productCatalogs.id, "main"),
                eq(productCatalogs.revision, revision),
              ),
            )
            .returning();
    if (!saved)
      return NextResponse.json(
        {
          error:
            "Products changed in another session. Reload this page before saving again.",
        },
        { status: 409 },
      );
    revalidateTag("product-catalog", { expire: 0 });
    revalidatePath("/", "layout");
    return NextResponse.json({ items: saved.items, revision: saved.revision });
  } catch (error) {
    console.error("[Products PATCH]", error);
    return NextResponse.json(
      { error: "Could not save this product. Please try again." },
      { status: 500 },
    );
  }
}
