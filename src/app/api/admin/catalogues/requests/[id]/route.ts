import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { db } from "@/db";
import { catalogueRequests } from "@/db/schema";
import { getSession } from "@/lib/auth";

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
  // The stored token hash identifies the row; it cannot authorize a PDF download.
  if (!/^[a-f0-9]{64}$/.test(id))
    return NextResponse.json(
      { error: "Invalid downloader record." },
      { status: 400, headers },
    );
  if (!db)
    return NextResponse.json(
      { error: "Database is not configured." },
      { status: 503, headers },
    );
  try {
    const [deleted] = await db
      .delete(catalogueRequests)
      .where(eq(catalogueRequests.tokenHash, id))
      .returning({ id: catalogueRequests.tokenHash });
    if (!deleted)
      return NextResponse.json(
        { error: "Downloader record not found." },
        { status: 404, headers },
      );
    return NextResponse.json({ deleted: true }, { headers });
  } catch (error) {
    console.error(
      "[Catalogue lead deletion]",
      error instanceof Error ? error.name : "Unknown error",
    );
    return NextResponse.json(
      { error: "Could not delete downloader details. Please try again." },
      { status: 503, headers },
    );
  }
}
