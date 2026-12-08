export const VIDEO_UPLOAD_TYPES = {
  "video/mp4": ".mp4",
  "video/webm": ".webm",
} as const;

export const MAX_VIDEO_UPLOAD_BYTES = 100 * 1024 * 1024;

export function isVideoUploadType(
  type: string,
): type is keyof typeof VIDEO_UPLOAD_TYPES {
  return Object.hasOwn(VIDEO_UPLOAD_TYPES, type);
}

export function videoUploadError(file: {
  type: string;
  size: number;
}): string | null {
  if (!isVideoUploadType(file.type)) return "Choose an MP4 or WebM video.";
  if (file.size === 0) return "The video file is empty.";
  if (file.size > MAX_VIDEO_UPLOAD_BYTES) return "Video too large (max 100MB).";
  return null;
}

// Check the container header as well as the browser-supplied MIME type.
export function hasVideoSignature(bytes: Uint8Array, type: string): boolean {
  if (type === "video/mp4") {
    return (
      bytes.length >= 12 &&
      bytes[4] === 0x66 &&
      bytes[5] === 0x74 &&
      bytes[6] === 0x79 &&
      bytes[7] === 0x70
    );
  }
  if (type === "video/webm") {
    return (
      bytes.length >= 4 &&
      bytes[0] === 0x1a &&
      bytes[1] === 0x45 &&
      bytes[2] === 0xdf &&
      bytes[3] === 0xa3
    );
  }
  return false;
}
