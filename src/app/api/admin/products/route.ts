import { NextRequest, NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { and, eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { productCatalogs } from "@/db/schema";
import { getSession } from "@/lib/auth";
import { getProductsRecord } from "@/lib/products";
import { parseProductsRecord } from "@/lib/products-shared";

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
