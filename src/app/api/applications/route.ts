import { NextResponse } from "next/server";

const MAX_RESUME_SIZE = 5 * 1024 * 1024;

export async function POST(request: Request) {
  const formData = await request.formData();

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
    !phone.trim()
  ) {
    return NextResponse.json({ error: "Missing required fields." }, { status: 400 });
  }

  if (!(resume instanceof File) || resume.size === 0) {
    return NextResponse.json({ error: "A resume/CV file is required." }, { status: 400 });
  }

  if (resume.size > MAX_RESUME_SIZE) {
    return NextResponse.json({ error: "Resume must be under 5MB." }, { status: 400 });
  }

  // Frontend-only stub: validates and acknowledges the submission but does
  // not persist it anywhere yet. Wire this up to real storage + a database
  // once the admin panel is built, then surface applications there.
  console.log("New job application received:", {
    jobSlug,
    jobTitle,
    name,
    email,
    phone,
    message: typeof message === "string" ? message : "",
    resumeName: resume.name,
    resumeType: resume.type,
    resumeSize: resume.size,
  });

  return NextResponse.json({ ok: true });
}
