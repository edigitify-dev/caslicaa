"use client";

import { useRef, useState } from "react";
import { Download, FileText, Loader2, Upload, X } from "lucide-react";

interface PdfUploaderProps {
  label?: string;
  description?: string;
  value: string;
  onChange: (url: string) => void;
  onUploadingChange?: (uploading: boolean) => void;
  disabled?: boolean;
}

export function PdfUploader({
  label = "Job description PDF",
  description = "Add a document for applicants",
  value,
  onChange,
  onUploadingChange,
  disabled = false,
}: PdfUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  async function uploadFile(file: File) {
    if (disabled || uploading) return;

    if (file.type !== "application/pdf") {
      setError("Choose a PDF file.");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setError("PDF must be 10 MB or smaller.");
      return;
    }

    setError("");
    setUploading(true);
    onUploadingChange?.(true);

    try {
      const formData = new FormData();
      formData.append("file", file);
      const response = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "PDF upload failed");
      onChange(result.url);
    } catch (uploadError) {
      setError(
        uploadError instanceof Error
          ? uploadError.message
          : "PDF upload failed",
      );
    } finally {
      setUploading(false);
      onUploadingChange?.(false);
    }
  }

  return (
    <div className="space-y-3">
      <div>
        <p className="text-[11px] font-semibold tracking-[0.24em] text-zinc-500 uppercase">
          {label}
        </p>
        <p className="mt-1 text-sm text-zinc-500">
          Optional. PDF only, up to 10 MB.
        </p>
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border border-zinc-200 bg-zinc-50 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-3">
          <span className="bg-primary/10 text-primary flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
            {uploading ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <FileText className="h-5 w-5" />
            )}
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-zinc-800">
              {uploading
                ? "Uploading PDF…"
                : value
                  ? `${label} attached`
                  : "No PDF attached"}
            </p>
            <p className="text-xs text-zinc-500">
              {value ? "Document uploaded" : description}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {value && (
            <a
              href={value}
              target="_blank"
              rel="noreferrer"
              className="hover:border-primary/30 hover:text-primary inline-flex h-10 items-center gap-2 rounded-xl border border-zinc-200 bg-white px-3 text-xs font-semibold text-zinc-700 transition-colors"
            >
              <Download className="h-4 w-4" />
              View PDF
            </a>
          )}
          <button
            type="button"
            disabled={disabled || uploading}
            onClick={() => inputRef.current?.click()}
            className="bg-primary hover:bg-primary-hover inline-flex h-10 items-center gap-2 rounded-xl px-3 text-xs font-semibold text-white transition-colors disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Upload className="h-4 w-4" />
            {value ? "Replace" : "Upload PDF"}
          </button>
          {value && (
            <button
              type="button"
              disabled={disabled || uploading}
              onClick={() => onChange("")}
              aria-label={`Remove ${label.toLowerCase()}`}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-500 transition-colors hover:border-red-200 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}

      <input
        ref={inputRef}
        type="file"
        aria-label={`Choose ${label.toLowerCase()} file`}
        accept="application/pdf,.pdf"
        disabled={disabled || uploading}
        className="hidden"
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) void uploadFile(file);
          event.currentTarget.value = "";
        }}
      />
    </div>
  );
}
