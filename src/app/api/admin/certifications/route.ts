import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { certificationCollections } from "@/db/schema";
import { getSession } from "@/lib/auth";
import { getCertificationsRecord } from "@/lib/certifications";
import { parseCertificationsRecord } from "@/lib/certifications-shared";

const headers = { "Cache-Control": "private, no-store" };

export async function GET() {
  if (!(await getSession()))
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401, headers },
    );
  try {
    return NextResponse.json(await getCertificationsRecord(), { headers });
  } catch {
    return NextResponse.json(
      {
        error:
          "Certificate storage is unavailable. Run the certifications migration if this is a new installation.",
      },
      { status: 503, headers },
    );
  }
}

export async function PUT(request: NextRequest) {
  if (!(await getSession()))
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401, headers },
    );
  if (
    request.headers.get("origin") &&
    request.headers.get("origin") !== request.nextUrl.origin
  )
    return NextResponse.json(
      { error: "Invalid request origin." },
      { status: 403, headers },
    );
  if (!db)
    return NextResponse.json(
      { error: "Certificate storage is unavailable." },
      { status: 503, headers },
    );
  let record;
  try {
    record = parseCertificationsRecord(await request.json());
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "Invalid certificate data.",
      },
      { status: 400, headers },
    );
  }
  try {
    const values = { items: record.items, updatedAt: new Date() };
    const [saved] =
      record.revision === 0
        ? await db
            .insert(certificationCollections)
            .values({ id: "main", ...values, revision: 1 })
            .onConflictDoUpdate({
              target: certificationCollections.id,
              set: {
                ...values,
                revision: sql`${certificationCollections.revision} + 1`,
              },
              setWhere: eq(certificationCollections.revision, record.revision),
            })
            .returning()
        : await db
            .update(certificationCollections)
            .set({
              ...values,
              revision: sql`${certificationCollections.revision} + 1`,
            })
            .where(
              sql`${certificationCollections.id} = 'main' AND ${certificationCollections.revision} = ${record.revision}`,
            )
            .returning();
    if (!saved)
      return NextResponse.json(
        {
          error:
            "Certificates changed in another session. Reload before saving again.",
        },
        { status: 409, headers },
      );
    revalidatePath("/certifications");
    return NextResponse.json(
      { items: saved.items, revision: saved.revision },
      { headers },
    );
  } catch {
    console.error("[Certifications PUT] Could not save certificates.");
    return NextResponse.json(
      { error: "Could not save certificates. Please try again." },
      { status: 500, headers },
    );
  }
}
