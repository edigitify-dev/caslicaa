import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { galleryCollections } from "@/db/schema";
import { getSession } from "@/lib/auth";
import { getGalleryRecord } from "@/lib/gallery";
import { parseGalleryRecord } from "@/lib/gallery-shared";

export async function GET() {
  if (!(await getSession()))
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    return NextResponse.json(await getGalleryRecord(), {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    console.error("[Gallery GET]", error);
    return NextResponse.json(
      {
        error: "Gallery storage is unavailable. Please try again later.",
      },
      { status: 503 },
    );
  }
}

export async function PUT(req: NextRequest) {
  if (!(await getSession()))
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!db)
    return NextResponse.json(
      { error: "Database is not configured." },
      { status: 503 },
    );

  let record;
  try {
    record = parseGalleryRecord(await req.json());
  } catch (error) {
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Invalid gallery data.",
      },
      { status: 400 },
    );
  }

  try {
    // The revision check makes concurrent edits fail safely instead of overwriting media.
    const values = {
      items: record.items,
      categories: record.categories,
      updatedAt: new Date(),
    };
    const [saved] =
      record.revision === 0
        ? await db
            .insert(galleryCollections)
            .values({ id: "main", ...values, revision: 1 })
            .onConflictDoUpdate({
              target: galleryCollections.id,
              set: {
                ...values,
                revision: sql`${galleryCollections.revision} + 1`,
              },
              setWhere: eq(galleryCollections.revision, record.revision),
            })
            .returning()
        : await db
            .update(galleryCollections)
            .set({
              ...values,
              revision: sql`${galleryCollections.revision} + 1`,
            })
            .where(
              sql`${galleryCollections.id} = 'main' AND ${galleryCollections.revision} = ${record.revision}`,
            )
            .returning();
    if (!saved)
      return NextResponse.json(
        {
          error:
            "The gallery changed in another session. Reload this page before editing again.",
        },
        { status: 409 },
      );
    revalidatePath("/gallery");
    return NextResponse.json({
      items: saved.items,
      categories: saved.categories,
      revision: saved.revision,
    });
  } catch (error) {
    console.error("[Gallery PUT]", error);
    return NextResponse.json(
      { error: "Could not save the gallery. Please try again." },
      { status: 500 },
    );
  }
}
