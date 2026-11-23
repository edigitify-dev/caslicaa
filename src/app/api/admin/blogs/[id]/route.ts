import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { blogs } from "@/db/schema";
import { and, eq, sql } from "drizzle-orm";
import { getSession } from "@/lib/auth";
import { revalidatePath } from "next/cache";

type Params = { params: Promise<{ id: string }> };

// ─── GET /api/admin/blogs/[id] ────────────────────────────────────────────────

export async function GET(_req: NextRequest, { params }: Params) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  if (!db) return NextResponse.json({ error: "Database not configured" }, { status: 503 });

  const { id } = await params;
  const numId = Number(id);

  try {
    const [blog] = await db
      .select()
      .from(blogs)
      .where(eq(blogs.id, numId))
      .limit(1);

    if (!blog) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json(blog, {
      headers: { "Cache-Control": "private, no-store" },
    });
  } catch (err) {
    console.error("[BLOGS GET ID]", err);
    return NextResponse.json({ error: "Failed to fetch blog" }, { status: 500 });
  }
}

// ─── PUT /api/admin/blogs/[id] ────────────────────────────────────────────────

export async function PUT(req: NextRequest, { params }: Params) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  if (!db) return NextResponse.json({ error: "Database not configured" }, { status: 503 });

  const { id } = await params;
  const numId = Number(id);

  try {
    const body = await req.json();
    if (!body || typeof body !== "object" || Array.isArray(body))
      return NextResponse.json({ error: "Invalid blog update." }, { status: 400 });
    const revision = body.revision;
    if (!Number.isSafeInteger(revision) || revision < 1)
      return NextResponse.json(
        { error: "Reload this blog before saving so you have its latest version." },
        { status: 400 },
      );
    const values = { ...body };
    delete values.revision;
    const [updated] = await db
      .update(blogs)
      .set({ ...values, revision: sql`${blogs.revision} + 1`, updatedAt: new Date() })
      .where(and(eq(blogs.id, numId), eq(blogs.revision, revision)))
      .returning();

    if (!updated) {
      const [current] = await db
        .select({ id: blogs.id })
        .from(blogs)
        .where(eq(blogs.id, numId))
        .limit(1);
      if (!current) return NextResponse.json({ error: "Not found" }, { status: 404 });
      return NextResponse.json(
        { error: "This blog changed in another editor. Copy your changes, reload the latest version, then apply them again." },
        { status: 409 },
      );
    }
    revalidatePath("/blog");
    revalidatePath("/blog/[slug]", "page");
    return NextResponse.json(updated);
  } catch (err) {
    console.error("[BLOGS PUT]", err);
    return NextResponse.json({ error: "Failed to update blog" }, { status: 500 });
  }
}

// ─── DELETE /api/admin/blogs/[id] ─────────────────────────────────────────────

export async function DELETE(req: NextRequest, { params }: Params) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  if (!db) return NextResponse.json({ error: "Database not configured" }, { status: 503 });

  const { id } = await params;
  const numId = Number(id);
  const revision = Number(req.nextUrl.searchParams.get("revision"));
  if (!Number.isSafeInteger(revision) || revision < 1)
    return NextResponse.json(
      { error: "Reload this blog before deleting so you have its latest version." },
      { status: 400 },
    );

  try {
    const [deleted] = await db
      .delete(blogs)
      .where(and(eq(blogs.id, numId), eq(blogs.revision, revision)))
      .returning({ id: blogs.id });
    if (!deleted) {
      const [current] = await db
        .select({ id: blogs.id })
        .from(blogs)
        .where(eq(blogs.id, numId))
        .limit(1);
      if (!current) return NextResponse.json({ error: "Not found" }, { status: 404 });
      return NextResponse.json(
        { error: "This blog changed in another editor. Reload the list before deleting it." },
        { status: 409 },
      );
    }
    revalidatePath("/blog");
    revalidatePath("/blog/[slug]", "page");
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[BLOGS DELETE]", err);
    return NextResponse.json({ error: "Failed to delete blog" }, { status: 500 });
  }
}
