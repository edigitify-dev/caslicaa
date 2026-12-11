import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { db } from "@/db";
import { enquiries } from "@/db/schema";
import { getSession } from "@/lib/auth";
import {
  enquiryStatuses,
  isEnquiryId,
  type EnquiryStatus,
} from "@/lib/enquiries-shared";

const headers = { "Cache-Control": "private, no-store" };

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  if (!(await getSession()))
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401, headers },
    );
  if (
    request.headers.get("origin") &&
    request.headers.get("origin") !== new URL(request.url).origin
  )
    return NextResponse.json(
      { error: "Invalid request origin." },
      { status: 403, headers },
    );
  const { id } = await context.params;
  if (!isEnquiryId(id))
    return NextResponse.json(
      { error: "Invalid enquiry reference." },
      { status: 400, headers },
    );
  if (!db)
    return NextResponse.json(
      { error: "Enquiry storage is unavailable." },
      { status: 503, headers },
    );
  try {
    const [deleted] = await db
      .delete(enquiries)
      .where(eq(enquiries.id, id))
      .returning({ id: enquiries.id });
    if (!deleted)
      return NextResponse.json(
        { error: "Enquiry not found." },
        { status: 404, headers },
      );
    return NextResponse.json({ deleted: true }, { headers });
  } catch (error) {
    console.error(
      "[Enquiry deletion]",
      error instanceof Error ? error.name : "Unknown error",
    );
    return NextResponse.json(
      { error: "Could not delete this enquiry. Please try again." },
      { status: 503, headers },
    );
  }
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  if (!(await getSession()))
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401, headers },
    );
  if (
    request.headers.get("origin") &&
    request.headers.get("origin") !== new URL(request.url).origin
  )
    return NextResponse.json(
      { error: "Invalid request origin." },
      { status: 403, headers },
    );
  const { id } = await context.params;
  if (!isEnquiryId(id))
    return NextResponse.json(
      { error: "Invalid enquiry reference." },
      { status: 400, headers },
    );
  let status: EnquiryStatus;
  try {
    const body = await request.json();
    if (!body || !enquiryStatuses.includes(body.status)) throw new Error();
    status = body.status;
  } catch {
    return NextResponse.json(
      { error: "Choose a valid enquiry status." },
      { status: 400, headers },
    );
  }
  if (!db)
    return NextResponse.json(
      { error: "Enquiry storage is unavailable." },
      { status: 503, headers },
    );
  try {
    const [saved] = await db
      .update(enquiries)
      .set({ status, updatedAt: new Date() })
      .where(eq(enquiries.id, id))
      .returning();
    if (!saved)
      return NextResponse.json(
        { error: "Enquiry not found." },
        { status: 404, headers },
      );
    return NextResponse.json(saved, { headers });
  } catch (error) {
    console.error(
      "[Enquiry status]",
      error instanceof Error ? error.name : "Unknown error",
    );
    return NextResponse.json(
      { error: "Could not update this enquiry. Please try again." },
      { status: 503, headers },
    );
  }
}
