import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { caseStudies } from "@/db/schema";
import { and, eq, sql } from "drizzle-orm";
import { getSession } from "@/lib/auth";
import { revalidatePath } from "next/cache";

type Params = { params: Promise<{ id: string }> };

export async function GET(_req: NextRequest, { params }: Params) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!db) return NextResponse.json({ error: "Database not configured" }, { status: 503 });

  const { id } = await params;
  try {
    const [cs] = await db.select().from(caseStudies).where(eq(caseStudies.id, Number(id))).limit(1);
    if (!cs) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json(cs, {
      headers: { "Cache-Control": "private, no-store" },
    });
  } catch (err) {
    console.error("[CASE STUDIES GET ID]", err);
    return NextResponse.json({ error: "Failed to fetch case study" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest, { params }: Params) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!db) return NextResponse.json({ error: "Database not configured" }, { status: 503 });

  const { id } = await params;
  try {
    const body = await req.json();
    if (!body || typeof body !== "object" || Array.isArray(body))
      return NextResponse.json({ error: "Invalid case study update." }, { status: 400 });
    const revision = body.revision;
    if (!Number.isSafeInteger(revision) || revision < 1)
      return NextResponse.json(
        { error: "Reload this case study before saving so you have its latest version." },
        { status: 400 },
      );
    delete body.revision;
    const [updated] = await db
      .update(caseStudies)
      .set({ ...body, revision: sql`${caseStudies.revision} + 1`, updatedAt: new Date() })
      .where(and(eq(caseStudies.id, Number(id)), eq(caseStudies.revision, revision)))
      .returning();
    if (!updated) {
      const [current] = await db
        .select({ id: caseStudies.id })
        .from(caseStudies)
        .where(eq(caseStudies.id, Number(id)))
        .limit(1);
      if (!current) return NextResponse.json({ error: "Not found" }, { status: 404 });
      return NextResponse.json(
        { error: "This case study changed in another editor. Copy your changes, reload the latest version, then apply them again." },
        { status: 409 },
      );
    }
    revalidatePath("/");
    revalidatePath("/case-studies");
    revalidatePath("/case-studies/[slug]", "page");
    return NextResponse.json(updated);
  } catch (err) {
    console.error("[CASE STUDIES PUT]", err);
    return NextResponse.json({ error: "Failed to update case study" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: Params) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!db) return NextResponse.json({ error: "Database not configured" }, { status: 503 });

  const { id } = await params;
  const revision = Number(req.nextUrl.searchParams.get("revision"));
  if (!Number.isSafeInteger(revision) || revision < 1)
    return NextResponse.json(
      { error: "Reload this case study before deleting so you have its latest version." },
      { status: 400 },
    );
  try {
    const [deleted] = await db
      .delete(caseStudies)
      .where(and(eq(caseStudies.id, Number(id)), eq(caseStudies.revision, revision)))
      .returning({ id: caseStudies.id });
    if (!deleted) {
      const [current] = await db
        .select({ id: caseStudies.id })
        .from(caseStudies)
        .where(eq(caseStudies.id, Number(id)))
        .limit(1);
      if (!current) return NextResponse.json({ error: "Not found" }, { status: 404 });
      return NextResponse.json(
        { error: "This case study changed in another editor. Reload the list before deleting it." },
        { status: 409 },
      );
    }
    revalidatePath("/");
    revalidatePath("/case-studies");
    revalidatePath("/case-studies/[slug]", "page");
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[CASE STUDIES DELETE]", err);
    return NextResponse.json({ error: "Failed to delete case study" }, { status: 500 });
  }
}
