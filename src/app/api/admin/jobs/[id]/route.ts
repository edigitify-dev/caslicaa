import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { jobs } from "@/db/schema";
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
    const [job] = await db.select().from(jobs).where(eq(jobs.id, Number(id))).limit(1);
    if (!job) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json(job, {
      headers: { "Cache-Control": "private, no-store" },
    });
  } catch (err) {
    console.error("[JOBS GET ID]", err);
    return NextResponse.json({ error: "Failed to fetch job" }, { status: 500 });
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
      return NextResponse.json({ error: "Invalid job update." }, { status: 400 });
    const revision = body.revision;
    if (!Number.isSafeInteger(revision) || revision < 1)
      return NextResponse.json(
        { error: "Reload this job before saving so you have its latest version." },
        { status: 400 },
      );
    delete body.revision;
    if ("descriptionPdfUrl" in body) {
      body.descriptionPdfUrl = body.descriptionPdfUrl || null;
    }
    const [updated] = await db
      .update(jobs)
      .set({ ...body, revision: sql`${jobs.revision} + 1`, updatedAt: new Date() })
      .where(and(eq(jobs.id, Number(id)), eq(jobs.revision, revision)))
      .returning();
    if (!updated) {
      const [current] = await db
        .select({ id: jobs.id })
        .from(jobs)
        .where(eq(jobs.id, Number(id)))
        .limit(1);
      if (!current) return NextResponse.json({ error: "Not found" }, { status: 404 });
      return NextResponse.json(
        { error: "This job changed in another editor. Copy your changes, reload the latest version, then apply them again." },
        { status: 409 },
      );
    }

    revalidatePath("/careers");
    revalidatePath("/careers/[slug]", "page");
    return NextResponse.json(updated);
  } catch (err) {
    console.error("[JOBS PUT]", err);
    return NextResponse.json({ error: "Failed to update job" }, { status: 500 });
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
      { error: "Reload this job before deleting so you have its latest version." },
      { status: 400 },
    );
  try {
    const [deleted] = await db
      .delete(jobs)
      .where(and(eq(jobs.id, Number(id)), eq(jobs.revision, revision)))
      .returning({ id: jobs.id });
    if (!deleted) {
      const [current] = await db
        .select({ id: jobs.id })
        .from(jobs)
        .where(eq(jobs.id, Number(id)))
        .limit(1);
      if (!current) return NextResponse.json({ error: "Not found" }, { status: 404 });
      return NextResponse.json(
        { error: "This job changed in another editor. Reload the list before deleting it." },
        { status: 409 },
      );
    }
    revalidatePath("/careers");
    revalidatePath("/careers/[slug]", "page");
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[JOBS DELETE]", err);
    return NextResponse.json({ error: "Failed to delete job" }, { status: 500 });
  }
}
