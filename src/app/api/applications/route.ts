import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { sendJobApplicationEmail } from "@/lib/brevo";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { careerApplications, careerApplicationResumes } from "@/db/schema";
import { isEnquiryId } from "@/lib/enquiries-shared";
import { MAX_RESUME_SIZE, resumeContentType } from "@/lib/applications-shared";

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
  if (Number(request.headers.get("content-length")) > MAX_RESUME_SIZE + 65536)
    return NextResponse.json(
      { error: "Application is too large." },
      { status: 413, headers },
    );
  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      { error: "Invalid application form." },
      { status: 400 },
    );
  }

  const name = formData.get("name");
  const email = formData.get("email");
  const phone = formData.get("phone");
  const jobSlug = formData.get("jobSlug");
  const jobTitle = formData.get("jobTitle");
  const message = formData.get("message");
  const resume = formData.get("resume");
  const reference = formData.get("id");
  if (reference !== null && !isEnquiryId(reference))
    return NextResponse.json(
      { error: "Invalid application reference." },
      { status: 400, headers },
    );
  const id = reference === null ? randomUUID() : String(reference);

  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof phone !== "string" ||
    typeof jobSlug !== "string" ||
    typeof jobTitle !== "string" ||
    !name.trim() ||
    !email.trim() ||
    !phone.trim() ||
    !jobSlug.trim() ||
    !jobTitle.trim()
  ) {
    return NextResponse.json(
      { error: "Missing required fields." },
      { status: 400 },
    );
  }

  if (
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
    email.length > 254 ||
    name.length > 150 ||
    jobTitle.length > 200 ||
    !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(jobSlug) ||
    jobSlug.length > 255 ||
    phone.length > 40 ||
    !/^[+\d\s().-]+$/.test(phone) ||
    phone.replace(/\D/g, "").length < 7 ||
    phone.replace(/\D/g, "").length > 15 ||
    (message !== null &&
      (typeof message !== "string" || message.length > 5000)) ||
    /[\r\n]/.test(name + jobTitle)
  ) {
    return NextResponse.json(
      { error: "Invalid application details." },
      { status: 400 },
    );
  }

  if (!(resume instanceof File) || resume.size === 0) {
    return NextResponse.json(
      { error: "A resume/CV file is required." },
      { status: 400 },
    );
  }

  if (resume.size > MAX_RESUME_SIZE) {
    return NextResponse.json(
      { error: "Resume must be under 5MB." },
      { status: 400 },
    );
  }

  if (!/\.(pdf|doc|docx)$/i.test(resume.name)) {
    return NextResponse.json(
      { error: "Resume must be a PDF, DOC or DOCX file." },
      { status: 400 },
    );
  }

  const bytes = Buffer.from(await resume.arrayBuffer());
  let contentType;
  try {
    contentType = resumeContentType(resume.name, bytes);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Invalid resume." },
      { status: 400, headers },
    );
  }
  const filename = resume.name.replace(/[^a-zA-Z0-9._-]/g, "_").slice(-150);
  if (!db)
    return NextResponse.json(
      { error: "We could not save your application. Please try again later." },
      { status: 503, headers },
    );
  const details = {
    id,
    jobSlug: jobSlug.trim(),
    jobTitle: jobTitle.trim(),
    name: name.trim(),
    email: email.trim().toLowerCase(),
    phone: phone.trim(),
    message: typeof message === "string" ? message.trim() : "",
    resumeFilename: filename,
    resumeContentType: contentType,
    resumeSize: bytes.length,
  };
  try {
    const [existing] = await db
      .select({ id: careerApplications.id })
      .from(careerApplications)
      .where(eq(careerApplications.id, id))
      .limit(1);
    if (existing) return NextResponse.json({ ok: true }, { headers });
    // The record and CV are committed together; deleting the record cascades to its CV.
    const [inserted] = await db.batch([
      db
        .insert(careerApplications)
        .values(details)
        .onConflictDoNothing()
        .returning({ id: careerApplications.id }),
      db
        .insert(careerApplicationResumes)
        .values({ applicationId: id, contentBase64: bytes.toString("base64") })
        .onConflictDoNothing(),
    ]);
    if (!inserted.length) return NextResponse.json({ ok: true }, { headers });
  } catch (error) {
    console.error(
      "[Application storage]",
      error instanceof Error ? error.name : "Unknown error",
    );
    return NextResponse.json(
      {
        error:
          "We could not save your application. Please try again or email hr@casilica.com.",
      },
      { status: 503, headers },
    );
  }
  let hrEmailStatus = "sent";
  try {
    await sendJobApplicationEmail({
      ...details,
      filename,
      bytes,
      deliveryId: `application-${id}`,
    });
  } catch {
    hrEmailStatus = "failed";
    console.error(
      "[Application HR notification] Delivery failed; application is saved in the admin inbox.",
    );
  }
  try {
    await db
      .update(careerApplications)
      .set({ hrEmailStatus })
      .where(eq(careerApplications.id, id));
  } catch {
    console.error(
      "[Application HR notification] Could not update delivery status.",
    );
  }
  return NextResponse.json({ ok: true }, { headers });
}
