import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { db } from "@/db";
import { careerApplications } from "@/db/schema";
import { getSession } from "@/lib/auth";
import { isEnquiryId } from "@/lib/enquiries-shared";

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
      { error: "Invalid application reference." },
      { status: 400, headers },
    );
  if (!db)
    return NextResponse.json(
      { error: "Application storage is unavailable." },
      { status: 503, headers },
    );
  try {
    // The foreign key removes the stored resume in the same database operation.
    const [deleted] = await db
      .delete(careerApplications)
      .where(eq(careerApplications.id, id))
      .returning({ id: careerApplications.id });
    if (!deleted)
      return NextResponse.json(
        { error: "Application not found." },
        { status: 404, headers },
      );
    return NextResponse.json({ deleted: true }, { headers });
  } catch (error) {
    console.error(
      "[Application deletion]",
      error instanceof Error ? error.name : "Unknown error",
    );
    return NextResponse.json(
      { error: "Could not delete this application. Please try again." },
      { status: 503, headers },
    );
  }
}
