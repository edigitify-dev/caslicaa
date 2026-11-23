import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { jobs } from "@/db/schema";
import { desc } from "drizzle-orm";
import { getSession } from "@/lib/auth";
import { revalidatePath } from "next/cache";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!db) return NextResponse.json({ error: "Database not configured" }, { status: 503 });

  try {
    const rows = await db.select().from(jobs).orderBy(desc(jobs.createdAt));
    return NextResponse.json(rows, {
      headers: { "Cache-Control": "private, no-store" },
    });
  } catch (err) {
    console.error("[JOBS GET]", err);
    return NextResponse.json({ error: "Failed to fetch jobs" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!db) return NextResponse.json({ error: "Database not configured" }, { status: 503 });

  try {
    const body = await req.json();
    const {
      slug,
      title,
      department,
      location,
      type,
      summary,
      descriptionPdfUrl,
      responsibilities,
      requirements,
    } = body;

    if (!slug || !title || !department || !location || !summary) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const [job] = await db
      .insert(jobs)
      .values({
        slug, title, department, location,
        type: type ?? "Full-time",
        summary,
        descriptionPdfUrl: descriptionPdfUrl || null,
        responsibilities: responsibilities ?? [],
        requirements: requirements ?? [],
        isActive: true,
      })
      .returning();

    revalidatePath("/careers");
    revalidatePath("/careers/[slug]", "page");

    return NextResponse.json(job, { status: 201 });
  } catch (err) {
    console.error("[JOBS POST]", err);
    return NextResponse.json({ error: "Failed to create job" }, { status: 500 });
  }
}
