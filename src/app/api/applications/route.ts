import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { sendJobApplicationEmail } from "@/lib/brevo";

export const runtime = "nodejs";

const MAX_RESUME_SIZE = 5 * 1024 * 1024;

export async function POST(request: Request) {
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

  try {
    await sendJobApplicationEmail({
      jobSlug: jobSlug.trim(),
      jobTitle: jobTitle.trim(),
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      message: typeof message === "string" ? message.trim() : "",
      filename: resume.name.replace(/[^a-zA-Z0-9._-]/g, "_"),
      bytes: Buffer.from(await resume.arrayBuffer()),
      deliveryId: `application-${randomUUID()}`,
    });
  } catch {
    return NextResponse.json(
      {
        error:
          "We could not send your application. Please try again or email hr@casilica.com.",
      },
      { status: 503 },
    );
  }

  return NextResponse.json({ ok: true });
}
