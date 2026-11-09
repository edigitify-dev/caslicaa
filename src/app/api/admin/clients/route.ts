import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { clientLogoCollections } from "@/db/schema";
import { getSession } from "@/lib/auth";
import { getClientLogosRecord } from "@/lib/clients";
import { parseClientLogosRecord } from "@/lib/clients-shared";

export async function GET() {
  if (!(await getSession()))
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    return NextResponse.json(await getClientLogosRecord(), {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    console.error("[Client logos GET]", error);
    return NextResponse.json(
      { error: "Client logo storage is unavailable. Please try again later." },
      { status: 503 },
    );
  }
}

export async function PUT(request: NextRequest) {
  if (!(await getSession()))
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!db)
    return NextResponse.json(
      { error: "Client logo storage is unavailable." },
      { status: 503 },
    );

  let record;
  try {
    record = parseClientLogosRecord(await request.json());
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Invalid logo data." },
      { status: 400 },
    );
  }

  try {
    const values = { items: record.items, updatedAt: new Date() };
    const [saved] =
      record.revision === 0
        ? await db
            .insert(clientLogoCollections)
            .values({ id: "main", ...values, revision: 1 })
            .onConflictDoUpdate({
              target: clientLogoCollections.id,
              set: {
                ...values,
                revision: sql`${clientLogoCollections.revision} + 1`,
              },
              setWhere: eq(clientLogoCollections.revision, record.revision),
            })
            .returning()
        : await db
            .update(clientLogoCollections)
            .set({
              ...values,
              revision: sql`${clientLogoCollections.revision} + 1`,
            })
            .where(
              sql`${clientLogoCollections.id} = 'main' AND ${clientLogoCollections.revision} = ${record.revision}`,
            )
            .returning();
    if (!saved)
      return NextResponse.json(
        {
          error:
            "Client logos changed in another session. Reload this page before saving again.",
        },
        { status: 409 },
      );

    revalidatePath("/", "layout");
    return NextResponse.json({ items: saved.items, revision: saved.revision });
  } catch (error) {
    console.error("[Client logos PUT]", error);
    return NextResponse.json(
      { error: "Could not save client logos. Please try again." },
      { status: 500 },
    );
  }
}
