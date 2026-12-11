import { and, desc, eq, ilike, or, sql } from "drizzle-orm";
import { NextResponse } from "next/server";
import { db } from "@/db";
import { enquiries } from "@/db/schema";
import { getSession } from "@/lib/auth";
import {
  enquirySources,
  enquiryStatuses,
  type EnquirySource,
  type EnquiryStatus,
} from "@/lib/enquiries-shared";

const headers = { "Cache-Control": "private, no-store" };

export async function GET(request: Request) {
  if (!(await getSession()))
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401, headers },
    );
  if (!db)
    return NextResponse.json(
      { error: "Enquiry storage is unavailable." },
      { status: 503, headers },
    );
  const params = new URL(request.url).searchParams;
  const query = (params.get("q") ?? "").trim().slice(0, 200);
  const status = params.get("status");
  const source = params.get("source");
  const page = Math.min(
    100000,
    Math.max(1, Number.parseInt(params.get("page") ?? "1", 10) || 1),
  );
  const pageSize = 20;
  const pattern = `%${query.replace(/[\\%_]/g, "\\$&")}%`;
  const where = and(
    enquiryStatuses.includes(status as EnquiryStatus)
      ? eq(enquiries.status, status as EnquiryStatus)
      : undefined,
    enquirySources.includes(source as EnquirySource)
      ? eq(enquiries.source, source as EnquirySource)
      : undefined,
    query
      ? or(
          ilike(enquiries.name, pattern),
          ilike(enquiries.email, pattern),
          ilike(enquiries.company, pattern),
          ilike(enquiries.phone, pattern),
          ilike(enquiries.topic, pattern),
          ilike(enquiries.product, pattern),
          ilike(enquiries.message, pattern),
        )
      : undefined,
  );
  try {
    const [items, [count]] = await Promise.all([
      db
        .select()
        .from(enquiries)
        .where(where)
        .orderBy(desc(enquiries.createdAt), desc(enquiries.id))
        .limit(pageSize)
        .offset((page - 1) * pageSize),
      db
        .select({ total: sql<number>`count(*)` })
        .from(enquiries)
        .where(where),
    ]);
    return NextResponse.json(
      { items, total: Number(count.total), page, pageSize },
      { headers },
    );
  } catch (error) {
    console.error(
      "[Enquiry inbox]",
      error instanceof Error ? error.name : "Unknown error",
    );
    return NextResponse.json(
      { error: "Could not load enquiries. Please try again." },
      { status: 503, headers },
    );
  }
}
