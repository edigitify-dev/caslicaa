import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { caseStudies } from "@/db/schema";
import { eq } from "drizzle-orm";
import { getSession } from "@/lib/auth";

type Params = { params: Promise<{ id: string }> };

export async function GET(_req: NextRequest, { params }: Params) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!db) return NextResponse.json({ error: "Database not configured" }, { status: 503 });

  const { id } = await params;
  try {
    const [cs] = await db.select().from(caseStudies).where(eq(caseStudies.id, Number(id))).limit(1);
    if (!cs) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json(cs);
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
    const [updated] = await db
      .update(caseStudies)
      .set({ ...body, updatedAt: new Date() })
      .where(eq(caseStudies.id, Number(id)))
      .returning();
    if (!updated) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json(updated);
  } catch (err) {
    console.error("[CASE STUDIES PUT]", err);
    return NextResponse.json({ error: "Failed to update case study" }, { status: 500 });
  }
}

export async function DELETE(_req: NextRequest, { params }: Params) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!db) return NextResponse.json({ error: "Database not configured" }, { status: 503 });

  const { id } = await params;
  try {
    await db.delete(caseStudies).where(eq(caseStudies.id, Number(id)));
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[CASE STUDIES DELETE]", err);
    return NextResponse.json({ error: "Failed to delete case study" }, { status: 500 });
  }
}
