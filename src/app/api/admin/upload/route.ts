import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { uploadToR2 } from "@/lib/r2";
import { randomUUID } from "crypto";
import sharp from "sharp";
import {
  hasVideoSignature,
  isVideoUploadType,
  VIDEO_UPLOAD_TYPES,
  videoUploadError,
} from "@/lib/video-upload";

const MAX_DIMENSION = 2000;
const WEBP_QUALITY = 80;

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/gif",
      "image/svg+xml",
      "application/pdf",
    ];
    const isVideo = isVideoUploadType(file.type);
    if (!allowedTypes.includes(file.type) && !isVideo) {
      return NextResponse.json(
        { error: "File type not allowed" },
        { status: 400 },
      );
    }

    const MAX_SIZE = 10 * 1024 * 1024; // 10MB
    if (isVideo) {
      const error = videoUploadError(file);
      if (error) return NextResponse.json({ error }, { status: 400 });
    } else if (file.size > MAX_SIZE) {
      return NextResponse.json(
        { error: "File too large (max 10MB)" },
        { status: 400 },
      );
    }

    const rawBuffer = Buffer.from(await file.arrayBuffer());
    const isPdf = file.type === "application/pdf";

    if (isVideo && !hasVideoSignature(rawBuffer, file.type)) {
      return NextResponse.json(
        { error: "Invalid video file" },
        { status: 400 },
      );
    }

    if (isPdf && rawBuffer.subarray(0, 5).toString("ascii") !== "%PDF-") {
      return NextResponse.json({ error: "Invalid PDF file" }, { status: 400 });
    }

    // Videos, GIF, SVG, and PDF files pass through unchanged. Raster images are
    // resized and re-encoded to WebP at upload time.
    const canTranscode =
      file.type === "image/jpeg" ||
      file.type === "image/png" ||
      file.type === "image/webp";

    let buffer = rawBuffer;
    let contentType = file.type;
    let ext = isVideoUploadType(file.type)
      ? VIDEO_UPLOAD_TYPES[file.type]
      : isPdf
        ? ".pdf"
        : file.type === "image/svg+xml"
          ? ".svg"
          : ".gif";
    let contentDisposition: string | undefined;

    if (canTranscode) {
      buffer = await sharp(rawBuffer)
        .resize({
          width: MAX_DIMENSION,
          height: MAX_DIMENSION,
          fit: "inside",
          withoutEnlargement: true,
        })
        .webp({ quality: WEBP_QUALITY })
        .toBuffer();
      contentType = "image/webp";
      ext = ".webp";
    }

    if (isPdf) {
      const filename =
        file.name
          .replace(/[^a-zA-Z0-9._-]+/g, "-")
          .replace(/^-+|-+$/g, "")
          .slice(0, 120) || "job-description.pdf";
      contentDisposition = `attachment; filename="${filename}"`;
    }

    const key = `uploads/${randomUUID()}${ext}`;
    const url = await uploadToR2(buffer, key, contentType, contentDisposition);

    return NextResponse.json({ url, key });
  } catch (err) {
    console.error("[UPLOAD]", err);
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}
