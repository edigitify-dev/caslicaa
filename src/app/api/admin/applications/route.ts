import { desc, ilike, or, sql } from "drizzle-orm";
import { NextResponse } from "next/server";
import { db } from "@/db";
import { careerApplications } from "@/db/schema";
import { getSession } from "@/lib/auth";

const headers = { "Cache-Control": "private, no-store" };

export async function GET(request: Request) {
  if (!(await getSession()))
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401, headers },
    );
  if (!db)
    return NextResponse.json(
      { error: "Application storage is unavailable." },
      { status: 503, headers },
    );
  const params = new URL(request.url).searchParams;
  const query = (params.get("q") ?? "").trim().slice(0, 200);
  const page = Math.min(
    100000,
    Math.max(1, Number.parseInt(params.get("page") ?? "1", 10) || 1),
  );
  const pageSize = 20;
  const pattern = `%${query.replace(/[\\%_]/g, "\\$&")}%`;
  const where = query
    ? or(
        ilike(careerApplications.name, pattern),
        ilike(careerApplications.email, pattern),
        ilike(careerApplications.phone, pattern),
        ilike(careerApplications.jobTitle, pattern),
        ilike(careerApplications.message, pattern),
      )
    : undefined;
  try {
    const [items, [count]] = await Promise.all([
      db
        .select()
        .from(careerApplications)
        .where(where)
        .orderBy(
          desc(careerApplications.createdAt),
          desc(careerApplications.id),
        )
        .limit(pageSize)
        .offset((page - 1) * pageSize),
      db
        .select({ total: sql<number>`count(*)` })
        .from(careerApplications)
        .where(where),
    ]);
    return NextResponse.json(
      { items, total: Number(count.total), page, pageSize },
      { headers },
    );
  } catch (error) {
    console.error(
      "[Application inbox]",
      error instanceof Error ? error.name : "Unknown error",
    );
    return NextResponse.json(
      { error: "Could not load applications. Please try again." },
      { status: 503, headers },
    );
  }
}
