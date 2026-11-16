import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { jobs } from "@/db/schema";
import { eq } from "drizzle-orm";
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
    return NextResponse.json(job);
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
    if ("descriptionPdfUrl" in body) {
      body.descriptionPdfUrl = body.descriptionPdfUrl || null;
    }
    const [updated] = await db
      .update(jobs)
      .set({ ...body, updatedAt: new Date() })
      .where(eq(jobs.id, Number(id)))
      .returning();
    if (!updated) return NextResponse.json({ error: "Not found" }, { status: 404 });

    revalidatePath("/careers");
    revalidatePath("/careers/[slug]", "page");
    return NextResponse.json(updated);
  } catch (err) {
    console.error("[JOBS PUT]", err);
    return NextResponse.json({ error: "Failed to update job" }, { status: 500 });
  }
}

export async function DELETE(_req: NextRequest, { params }: Params) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!db) return NextResponse.json({ error: "Database not configured" }, { status: 503 });

  const { id } = await params;
  try {
    await db.delete(jobs).where(eq(jobs.id, Number(id)));
    revalidatePath("/careers");
    revalidatePath("/careers/[slug]", "page");
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[JOBS DELETE]", err);
    return NextResponse.json({ error: "Failed to delete job" }, { status: 500 });
  }
}
