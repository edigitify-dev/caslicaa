import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { db } from "@/db";
import { careerApplications, careerApplicationResumes } from "@/db/schema";
import { getSession } from "@/lib/auth";
import { isEnquiryId } from "@/lib/enquiries-shared";

export const runtime = "nodejs";
const headers = {
  "Cache-Control": "private, no-store",
  "X-Content-Type-Options": "nosniff",
};

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  if (!(await getSession()))
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401, headers },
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
    const [resume] = await db
      .select({
        contentBase64: careerApplicationResumes.contentBase64,
        filename: careerApplications.resumeFilename,
        contentType: careerApplications.resumeContentType,
      })
      .from(careerApplicationResumes)
      .innerJoin(
        careerApplications,
        eq(careerApplications.id, careerApplicationResumes.applicationId),
      )
      .where(eq(careerApplications.id, id))
      .limit(1);
    if (!resume)
      return NextResponse.json(
        { error: "Resume not found." },
        { status: 404, headers },
      );
    const filename =
      resume.filename.replace(/[^a-zA-Z0-9._-]/g, "_") || "resume";
    return new Response(
      new Uint8Array(Buffer.from(resume.contentBase64, "base64")),
      {
        headers: {
          ...headers,
          "Content-Type": resume.contentType,
          "Content-Disposition": `attachment; filename="${filename}"`,
        },
      },
    );
  } catch (error) {
    console.error(
      "[Application resume]",
      error instanceof Error ? error.name : "Unknown error",
    );
    return NextResponse.json(
      { error: "Could not download this resume. Please try again." },
      { status: 503, headers },
    );
  }
}
