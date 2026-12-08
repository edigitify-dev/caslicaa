"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Upload, X, Loader2 } from "lucide-react";
import { videoUploadError } from "@/lib/video-upload";

interface ImageUploaderProps {
  value: string;
  onChange: (url: string) => void;
  label?: string;
  onUploadingChange?: (uploading: boolean) => void;
  disabled?: boolean;
  mediaType?: "image" | "video";
}

export function ImageUploader({
  value,
  onChange,
  label = "Image",
  onUploadingChange,
  disabled = false,
  mediaType = "image",
}: ImageUploaderProps) {
  const isVideo = mediaType === "video";
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const uploadLock = useRef(false);
  let canPreview = false;
  if (value && !/[\\\r\n\t]/.test(value)) {
    if (value.startsWith("/") && !value.startsWith("//")) canPreview = true;
    else {
      try {
        const url = new URL(value);
        canPreview =
          url.protocol === "https:" &&
          !url.username &&
          !url.password &&
          !/\s/.test(value);
      } catch {
        // Keep incomplete URLs editable without passing them to next/image.
      }
    }
  }

  async function handleFile(file: File) {
    if (disabled || uploadLock.current) return;
    if (isVideo) {
      const validationError = videoUploadError(file);
      if (validationError) {
        setError(validationError);
        return;
      }
    } else if (!file.type.startsWith("image/")) {
      setError("Choose an image file.");
      return;
    }
    uploadLock.current = true;
    setUploading(true);
    onUploadingChange?.(true);
    setError(null);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: fd,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Upload failed");
      onChange(data.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      uploadLock.current = false;
      setUploading(false);
      onUploadingChange?.(false);
    }
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }

  return (
    <div className="space-y-3">
      <label className="block text-[11px] font-semibold tracking-[0.24em] text-zinc-500 uppercase">
        {label}
      </label>

      {value && canPreview ? (
        <div className="group relative overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm">
          <div className="relative aspect-[16/9] w-full bg-zinc-100">
            {isVideo ? (
              <video
                key={value}
                src={value}
                controls
                playsInline
                preload="metadata"
                aria-label="Video preview"
                className="h-full w-full object-contain"
              />
            ) : (
              <Image
                src={value}
                alt="Preview"
                fill
                className="object-cover"
                unoptimized
                sizes="600px"
              />
            )}
          </div>
          <div
            className={
              isVideo
                ? "flex items-center justify-center gap-2 bg-zinc-100 p-3"
                : "absolute inset-0 flex items-center justify-center bg-black/45 opacity-0 transition-opacity group-focus-within:opacity-100 group-hover:opacity-100"
            }
          >
            <button
              type="button"
              disabled={disabled || uploading}
              onClick={() => inputRef.current?.click()}
              className="mr-2 rounded-full bg-white px-4 py-2 text-xs font-bold text-zinc-800 shadow-lg"
            >
              {uploading ? "Uploading…" : "Replace"}
            </button>
            <button
              type="button"
              disabled={disabled || uploading}
              onClick={() => onChange("")}
              className="flex items-center gap-2 rounded-full bg-red-500 px-4 py-2 text-xs font-bold text-white shadow-lg shadow-red-500/30 hover:bg-red-600"
            >
              <X className="h-3.5 w-3.5" />
              Remove
            </button>
          </div>
        </div>
      ) : (
        <div
          role="button"
          tabIndex={disabled || uploading ? -1 : 0}
          aria-label={`Upload ${label.toLowerCase()}`}
          aria-disabled={disabled || uploading}
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
          onClick={() => {
            if (!disabled && !uploading) inputRef.current?.click();
          }}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              if (!disabled && !uploading) inputRef.current?.click();
            }
          }}
          className="hover:border-primary hover:bg-primary/5 flex aspect-[16/9] cursor-pointer flex-col items-center justify-center gap-3 rounded-3xl border-2 border-dashed border-zinc-300 bg-gradient-to-br from-zinc-50 to-white transition-all"
        >
          {uploading ? (
            <>
              <Loader2 className="text-primary h-8 w-8 animate-spin" />
              <p className="text-sm font-medium text-zinc-500">Uploading…</p>
            </>
          ) : (
            <>
              <Upload className="h-8 w-8 text-zinc-400" />
              <div className="text-center">
                <p className="text-sm font-semibold text-zinc-700">
                  Click or drag & drop
                </p>
                <p className="text-xs text-zinc-500">
                  {isVideo
                    ? "MP4, WebM · max 100MB"
                    : "PNG, JPG, WebP · max 10MB"}
                </p>
              </div>
            </>
          )}
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept={isVideo ? "video/mp4,video/webm,.mp4,.webm" : "image/*"}
        aria-label={`Choose ${label.toLowerCase()} file`}
        disabled={disabled || uploading}
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) handleFile(f);
          e.target.value = "";
        }}
      />

      {/* Also allow pasting a URL directly */}
      <input
        type="text"
        aria-label={`${label} URL`}
        disabled={disabled || uploading}
        placeholder={
          isVideo ? "Or paste a direct video URL…" : "Or paste an image URL…"
        }
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="focus:border-primary focus:ring-primary/10 w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-700 shadow-sm transition outline-none placeholder:text-zinc-400 focus:ring-4"
      />

      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}
