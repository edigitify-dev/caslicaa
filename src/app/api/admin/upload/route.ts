import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { uploadToR2 } from "@/lib/r2";
import { randomUUID } from "crypto";
import sharp from "sharp";

const MAX_DIMENSION = 2000;
const WEBP_QUALITY = 80;

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/svg+xml"];
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json({ error: "File type not allowed" }, { status: 400 });
    }

    const MAX_SIZE = 10 * 1024 * 1024; // 10MB
    if (file.size > MAX_SIZE) {
      return NextResponse.json({ error: "File too large (max 10MB)" }, { status: 400 });
    }

    const rawBuffer = Buffer.from(await file.arrayBuffer());

    // GIF (animation) and SVG (vector) pass through untouched; everything
    // else is resized and re-encoded to WebP once here, at upload time,
    // instead of asking Vercel's image optimizer to redo it on every request.
    const canTranscode = file.type === "image/jpeg" || file.type === "image/png" || file.type === "image/webp";

    let buffer = rawBuffer;
    let contentType = file.type;
    let ext = file.type === "image/svg+xml" ? ".svg" : ".gif";

    if (canTranscode) {
      buffer = await sharp(rawBuffer)
        .resize({ width: MAX_DIMENSION, height: MAX_DIMENSION, fit: "inside", withoutEnlargement: true })
        .webp({ quality: WEBP_QUALITY })
        .toBuffer();
      contentType = "image/webp";
      ext = ".webp";
    }

    const key = `uploads/${randomUUID()}${ext}`;
    const url = await uploadToR2(buffer, key, contentType);

    return NextResponse.json({ url, key });
  } catch (err) {
    console.error("[UPLOAD]", err);
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}
