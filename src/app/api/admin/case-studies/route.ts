import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { caseStudies } from "@/db/schema";
import { desc } from "drizzle-orm";
import { getSession } from "@/lib/auth";
import { revalidatePath } from "next/cache";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!db) return NextResponse.json({ error: "Database not configured" }, { status: 503 });

  try {
    const rows = await db.select().from(caseStudies).orderBy(desc(caseStudies.createdAt));
    return NextResponse.json(rows, {
      headers: { "Cache-Control": "private, no-store" },
    });
  } catch (err) {
    console.error("[CASE STUDIES GET]", err);
    return NextResponse.json({ error: "Failed to fetch case studies" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!db) return NextResponse.json({ error: "Database not configured" }, { status: 503 });

  try {
    const body = await req.json();
    const { slug, client, industry, category, image, title, summary, challenge, solution } = body;

    if (!slug || !client || !title || !image || !challenge || !solution) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const [cs] = await db
      .insert(caseStudies)
      .values({
        slug, client,
        industry: industry ?? "",
        category: category ?? "",
        image, title, summary: summary ?? "",
        location: body.location ?? null,
        year: body.year ?? null,
        challenge,
        keyIssues: body.keyIssues ?? [],
        solution,
        solutionDetails: body.solutionDetails ?? [],
        results: body.results ?? [],
        metrics: body.metrics ?? [],
        testimonial: body.testimonial ?? null,
        cta: body.cta ?? "Request a Site Assessment",
      })
      .returning();

    revalidatePath("/");
    revalidatePath("/case-studies");
    revalidatePath("/case-studies/[slug]", "page");
    return NextResponse.json(cs, { status: 201 });
  } catch (err) {
    console.error("[CASE STUDIES POST]", err);
    return NextResponse.json({ error: "Failed to create case study" }, { status: 500 });
  }
}
