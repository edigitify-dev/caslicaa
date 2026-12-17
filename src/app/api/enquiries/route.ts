import { createHash } from "node:crypto";
import { eq, sql } from "drizzle-orm";
import { NextResponse } from "next/server";
import { db } from "@/db";
import { enquiries, enquiryRateLimits } from "@/db/schema";
import { parseEnquiry } from "@/lib/enquiries-shared";
import { sendEnquiryEmail } from "@/lib/brevo";

export const runtime = "nodejs";
const headers = { "Cache-Control": "private, no-store" };

export async function POST(request: Request) {
  if (
    request.headers.get("origin") &&
    request.headers.get("origin") !== new URL(request.url).origin
  )
    return NextResponse.json(
      { error: "Invalid request origin." },
      { status: 403, headers },
    );
  if (
    request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !==
    "application/json"
  )
    return NextResponse.json(
      { error: "Expected JSON." },
      { status: 415, headers },
    );
  if (Number(request.headers.get("content-length")) > 32768)
    return NextResponse.json(
      { error: "Enquiry is too large." },
      { status: 413, headers },
    );
  let input;
  try {
    const raw = await request.text();
    if (raw.length > 32768)
      return NextResponse.json(
        { error: "Enquiry is too large." },
        { status: 413, headers },
      );
    input = parseEnquiry(JSON.parse(raw));
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof SyntaxError
            ? "Invalid enquiry details."
            : error instanceof Error
              ? error.message
              : "Invalid enquiry details.",
      },
      { status: 400, headers },
    );
  }
  if (!db)
    return NextResponse.json(
      { error: "We could not save your enquiry. Please try again later." },
      { status: 503, headers },
    );
  try {
    // A retry after a lost response must not create a second inbox entry.
    const [existing] = await db
      .select({ id: enquiries.id })
      .from(enquiries)
      .where(eq(enquiries.id, input.id))
      .limit(1);
    if (existing) return NextResponse.json({ ok: true }, { headers });
    const key = createHash("sha256").update(input.email).digest("hex");
    const resetsAt = new Date(Date.now() + 15 * 60 * 1000);
    const [quota] = await db
      .insert(enquiryRateLimits)
      .values({ key, count: 1, resetsAt })
      .onConflictDoUpdate({
        target: enquiryRateLimits.key,
        set: {
          count: sql`CASE WHEN ${enquiryRateLimits.resetsAt} <= now() THEN 1 ELSE ${enquiryRateLimits.count} + 1 END`,
          resetsAt: sql`CASE WHEN ${enquiryRateLimits.resetsAt} <= now() THEN ${resetsAt} ELSE ${enquiryRateLimits.resetsAt} END`,
        },
        setWhere: sql`${enquiryRateLimits.resetsAt} <= now() OR ${enquiryRateLimits.count} < 5`,
      })
      .returning({ key: enquiryRateLimits.key });
    if (!quota)
      return NextResponse.json(
        { error: "Too many enquiries. Please try again in 15 minutes." },
        { status: 429, headers: { ...headers, "Retry-After": "900" } },
      );
    const [inserted] = await db
      .insert(enquiries)
      .values(input)
      .onConflictDoNothing({ target: enquiries.id })
      .returning({ id: enquiries.id });
    if (!inserted) return NextResponse.json({ ok: true }, { headers });
    try {
      await sendEnquiryEmail(input);
    } catch {
      console.error(
        "[Enquiry sales notification] Delivery failed; enquiry is saved in the admin inbox.",
      );
    }
    return NextResponse.json({ ok: true }, { status: 201, headers });
  } catch (error) {
    console.error(
      "[Enquiry submission]",
      error instanceof Error ? error.name : "Unknown error",
    );
    return NextResponse.json(
      { error: "We could not save your enquiry. Please try again." },
      { status: 503, headers },
    );
  }
}
