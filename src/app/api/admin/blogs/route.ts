import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { blogs } from "@/db/schema";
import { desc } from "drizzle-orm";
import { getSession } from "@/lib/auth";
import { revalidatePath } from "next/cache";

// ─── GET /api/admin/blogs ─────────────────────────────────────────────────────

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  if (!db) return NextResponse.json({ error: "Database not configured" }, { status: 503 });

  try {
    const rows = await db
      .select()
      .from(blogs)
      .orderBy(desc(blogs.createdAt));
    return NextResponse.json(rows, {
      headers: { "Cache-Control": "private, no-store" },
    });
  } catch (err) {
    console.error("[BLOGS GET]", err);
    return NextResponse.json({ error: "Failed to fetch blogs" }, { status: 500 });
  }
}

// ─── POST /api/admin/blogs ────────────────────────────────────────────────────

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  if (!db) return NextResponse.json({ error: "Database not configured" }, { status: 503 });

  try {
    const body = await req.json();
    const {
      slug, title, excerpt, category, readTime, publishedAt, featured,
      authorName, authorRole, authorAvatar, image, tags, keyTakeaways,
      tableOfContents, contentIntro, contentSections, contentConclusion,
    } = body;

    if (!slug || !title || !excerpt || !category || !image) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const [blog] = await db
      .insert(blogs)
      .values({
        slug, title, excerpt, category,
        readTime: readTime ?? "5 min read",
        publishedAt: publishedAt ?? new Date().toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" }),
        featured: featured ?? false,
        authorName: authorName ?? "Casilica Team",
        authorRole: authorRole ?? "",
        authorAvatar: authorAvatar ?? null,
        image,
        tags: tags ?? [],
        keyTakeaways: keyTakeaways ?? [],
        tableOfContents: tableOfContents ?? [],
        contentIntro: contentIntro ?? "",
        contentSections: contentSections ?? [],
        contentConclusion: contentConclusion ?? "",
      })
      .returning();

    revalidatePath("/blog");
    revalidatePath("/blog/[slug]", "page");

    return NextResponse.json(blog, { status: 201 });
  } catch (err) {
    console.error("[BLOGS POST]", err);
    return NextResponse.json({ error: "Failed to create blog" }, { status: 500 });
  }
}
