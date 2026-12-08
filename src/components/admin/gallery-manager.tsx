"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Images,
  Loader2,
  Pencil,
  Plus,
  Save,
  Trash2,
  Video,
} from "lucide-react";
import { galleryCategories } from "@/config/gallery";
import {
  type GalleryRecord,
  type ManagedGalleryItem,
} from "@/lib/gallery-shared";
import { ImageUploader } from "@/components/admin/image-uploader";

const buttonClass =
  "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50";
const inputClass =
  "mt-2 w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-900 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20";

export function GalleryManager() {
  const [record, setRecord] = useState<GalleryRecord | null>(null);
  const [editor, setEditor] = useState<ManagedGalleryItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const lock = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    async function load() {
      try {
        const response = await fetch("/api/admin/gallery", {
          cache: "no-store",
        });
        const data = await response.json();
        if (!response.ok)
          throw new Error(data.error || "Could not load the gallery.");
        setRecord(data);
      } catch (error) {
        setError(
          error instanceof Error
            ? error.message
            : "Could not load the gallery.",
        );
      } finally {
        setLoading(false);
      }
    }
    void load();
  }, []);

  function edit(item: ManagedGalleryItem) {
    setEditor({ ...item });
    setError("");
    setNotice("");
    requestAnimationFrame(() => {
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      formRef.current
        ?.querySelector<HTMLInputElement>("#photo-title")
        ?.focus({ preventScroll: true });
    });
  }

  async function persist(items: ManagedGalleryItem[], message: string) {
    if (!record || lock.current) return;
    lock.current = true;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const response = await fetch("/api/admin/gallery", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items, revision: record.revision }),
      });
      const data = await response.json();
      if (!response.ok)
        throw new Error(data.error || "Could not save the gallery.");
      setRecord(data);
      setEditor(null);
      setNotice(message);
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Could not save the gallery.",
      );
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!editor || !record || uploading) return;
    if (!editor.src.trim()) {
      setError("Upload a photo or video, or paste its URL before saving.");
      return;
    }
    const exists = record.items.some((item) => item.id === editor.id);
    void persist(
      exists
        ? record.items.map((item) => (item.id === editor.id ? editor : item))
        : [...record.items, editor],
      exists ? "Gallery item updated." : "Item added to the gallery.",
    );
  }

  function remove(item: ManagedGalleryItem) {
    if (
      !record ||
      !window.confirm(`Remove "${item.caption}" from the gallery?`)
    )
      return;
    void persist(
      record.items.filter((photo) => photo.id !== item.id),
      "Item removed from the gallery.",
    );
  }

  const disabled = busy || uploading;
  const exists = editor && record?.items.some((item) => item.id === editor.id);

  return (
    <div className="w-full space-y-6">
      <div className="flex flex-col gap-4 rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-900">
            Gallery
          </h1>
          <p className="mt-2 text-sm text-zinc-500">
            Add photos and videos, edit their titles, and manage your public
            gallery.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2">
          <Link
            href="/gallery"
            target="_blank"
            rel="noopener noreferrer"
            className={`${buttonClass} border border-zinc-200 text-zinc-700 hover:bg-zinc-50`}
          >
            Preview <ArrowUpRight className="h-4 w-4" />
          </Link>
          <button
            type="button"
            disabled={!record || disabled || !!editor}
            onClick={() =>
              edit({
                id: crypto.randomUUID(),
                mediaType: "image",
                src: "",
                alt: "",
                caption: "",
                subtitle: "",
                category: galleryCategories[0].slug,
                featured: false,
              })
            }
            className={`${buttonClass} bg-primary hover:bg-primary-hover text-white`}
          >
            <Plus className="h-4 w-4" /> Add photo
          </button>
          <button
            type="button"
            disabled={!record || disabled || !!editor}
            onClick={() =>
              edit({
                id: crypto.randomUUID(),
                mediaType: "video",
                src: "",
                alt: "",
                caption: "",
                subtitle: "",
                category: galleryCategories[0].slug,
                featured: false,
              })
            }
            className={`${buttonClass} bg-primary hover:bg-primary-hover text-white`}
          >
            <Video className="h-4 w-4" /> Add video
          </button>
        </div>
      </div>
      {error && (
        <p
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          {error}
        </p>
      )}
      {notice && (
        <p
          role="status"
          className="rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-800"
        >
          {notice}
        </p>
      )}
      {editor && (
        <form
          ref={formRef}
          onSubmit={save}
          className="scroll-mt-6 rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm"
        >
          <h2 className="mb-5 text-xl font-semibold text-zinc-900">
            {editor.mediaType === "video"
              ? exists
                ? "Edit video"
                : "Add video"
              : exists
                ? "Edit photo"
                : "Add photo"}
          </h2>
          <fieldset disabled={busy} className="grid gap-6 lg:grid-cols-2">
            <ImageUploader
              label={
                editor.mediaType === "video" ? "Gallery video" : "Gallery image"
              }
              mediaType={editor.mediaType}
              disabled={busy}
              value={editor.src}
              onChange={(src) =>
                setEditor((current) => (current ? { ...current, src } : null))
              }
              onUploadingChange={setUploading}
            />
            <div className="space-y-4">
              <label
                className="block text-sm font-medium text-zinc-700"
                htmlFor="photo-title"
              >
                Title <span aria-hidden="true">*</span>
                <input
                  id="photo-title"
                  required
                  maxLength={250}
                  value={editor.caption}
                  onChange={(event) =>
                    setEditor({ ...editor, caption: event.target.value })
                  }
                  className={inputClass}
                />
              </label>
              <label
                className="block text-sm font-medium text-zinc-700"
                htmlFor="photo-category"
              >
                Category
                <select
                  id="photo-category"
                  value={editor.category}
                  onChange={(event) =>
                    setEditor({ ...editor, category: event.target.value })
                  }
                  className={inputClass}
                >
                  {galleryCategories.map((category) => (
                    <option key={category.slug} value={category.slug}>
                      {category.label}
                    </option>
                  ))}
                </select>
              </label>
              <label
                className="block text-sm font-medium text-zinc-700"
                htmlFor="photo-subtitle"
              >
                Subtitle (optional)
                <input
                  id="photo-subtitle"
                  maxLength={250}
                  value={editor.subtitle ?? ""}
                  onChange={(event) =>
                    setEditor({ ...editor, subtitle: event.target.value })
                  }
                  className={inputClass}
                />
              </label>
              <label
                className="block text-sm font-medium text-zinc-700"
                htmlFor="photo-alt"
              >
                Media description (optional)
                <input
                  id="photo-alt"
                  maxLength={500}
                  value={editor.alt}
                  onChange={(event) =>
                    setEditor({ ...editor, alt: event.target.value })
                  }
                  className={inputClass}
                />
                <span className="mt-1 block text-xs font-normal text-zinc-500">
                  Used by screen readers. Defaults to the title.
                </span>
              </label>
            </div>
          </fieldset>
          <div className="mt-6 flex flex-wrap justify-end gap-3">
            <button
              type="button"
              disabled={disabled}
              onClick={() => {
                setEditor(null);
                setError("");
              }}
              className={`${buttonClass} border border-zinc-200 text-zinc-700`}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={disabled}
              className={`${buttonClass} bg-primary hover:bg-primary-hover text-white`}
            >
              {disabled ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Save className="h-4 w-4" />
              )}
              {uploading
                ? "Uploading…"
                : busy
                  ? "Saving…"
                  : exists
                    ? "Save changes"
                    : "Add to gallery"}
            </button>
          </div>
        </form>
      )}
      {loading ? (
        <p role="status" className="py-12 text-center text-sm text-zinc-500">
          Loading gallery…
        </p>
      ) : (
        record && (
          <section aria-label="Gallery photos and videos">
            <h2 className="mb-4 font-semibold text-zinc-700">
              All photos and videos ({record.items.length})
            </h2>
            {record.items.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-zinc-300 bg-white py-16 text-center text-zinc-500">
                <Images className="mx-auto mb-3 h-8 w-8" />
                <p>
                  No media yet. Add your first photo or video to get started.
                </p>
              </div>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {record.items.map((item) => (
                  <article
                    key={item.id}
                    className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm"
                  >
                    <div className="relative aspect-[4/3] bg-zinc-100">
                      {item.mediaType === "video" ? (
                        <video
                          src={item.src}
                          controls
                          playsInline
                          preload="metadata"
                          aria-label={item.alt || item.caption}
                          className="h-full w-full object-contain"
                        />
                      ) : (
                        <Image
                          src={item.src}
                          alt={item.alt}
                          fill
                          unoptimized
                          sizes="(min-width: 1280px) 33vw, 50vw"
                          className="object-cover"
                        />
                      )}
                    </div>
                    <div className="space-y-3 p-4">
                      <div>
                        <p className="text-xs text-zinc-500">
                          {
                            galleryCategories.find(
                              (category) => category.slug === item.category,
                            )?.label
                          }
                        </p>
                        <h3 className="mt-1 font-semibold break-words text-zinc-900">
                          {item.caption}
                        </h3>
                        {item.subtitle && (
                          <p className="mt-1 text-sm text-zinc-500">
                            {item.subtitle}
                          </p>
                        )}
                      </div>
                      <div className="flex gap-2 border-t border-zinc-100 pt-3">
                        <button
                          type="button"
                          aria-label={`Edit ${item.caption}`}
                          disabled={disabled || !!editor}
                          onClick={() => edit(item)}
                          className={`${buttonClass} border border-zinc-200 text-zinc-700 hover:bg-zinc-50`}
                        >
                          <Pencil className="h-4 w-4" /> Edit
                        </button>
                        <button
                          type="button"
                          aria-label={`Remove ${item.caption}`}
                          disabled={disabled || !!editor}
                          onClick={() => remove(item)}
                          className={`${buttonClass} text-red-600 hover:bg-red-50`}
                        >
                          <Trash2 className="h-4 w-4" /> Remove
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        )
      )}
    </div>
  );
}
