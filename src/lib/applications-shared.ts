export type CareerApplicationRecord = {
  id: string;
  name: string;
  email: string;
  phone: string;
  jobSlug: string;
  jobTitle: string;
  message: string;
  resumeFilename: string;
  resumeContentType: string;
  resumeSize: number;
  hrEmailStatus: string;
  createdAt: string;
};

export const MAX_RESUME_SIZE = 5 * 1024 * 1024;

export function resumeContentType(filename: string, bytes: Uint8Array) {
  const buffer = Buffer.from(bytes);
  if (
    /\.pdf$/i.test(filename) &&
    buffer.subarray(0, 5).toString("ascii") === "%PDF-"
  )
    return "application/pdf";
  if (
    /\.doc$/i.test(filename) &&
    buffer
      .subarray(0, 8)
      .equals(Buffer.from([0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1]))
  )
    return "application/msword";
  if (
    /\.docx$/i.test(filename) &&
    buffer.subarray(0, 4).equals(Buffer.from([0x50, 0x4b, 0x03, 0x04]))
  )
    return "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
  throw new Error(
    "The resume contents do not match its PDF or Word file extension.",
  );
}
