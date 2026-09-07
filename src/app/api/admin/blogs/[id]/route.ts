import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { blogs } from "@/db/schema";
import { eq } from "drizzle-orm";
import { getSession } from "@/lib/auth";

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
    return NextResponse.json(blog);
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
    const [updated] = await db
      .update(blogs)
      .set({ ...body, updatedAt: new Date() })
      .where(eq(blogs.id, numId))
      .returning();

    if (!updated) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json(updated);
  } catch (err) {
    console.error("[BLOGS PUT]", err);
    return NextResponse.json({ error: "Failed to update blog" }, { status: 500 });
  }
}

// ─── DELETE /api/admin/blogs/[id] ─────────────────────────────────────────────

export async function DELETE(_req: NextRequest, { params }: Params) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  if (!db) return NextResponse.json({ error: "Database not configured" }, { status: 503 });

  const { id } = await params;
  const numId = Number(id);

  try {
    await db.delete(blogs).where(eq(blogs.id, numId));
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[BLOGS DELETE]", err);
    return NextResponse.json({ error: "Failed to delete blog" }, { status: 500 });
  }
}
