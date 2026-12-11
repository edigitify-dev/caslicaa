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
import type { GalleryCategory } from "@/config/gallery";
import {
  createGalleryCategorySlug,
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
  const [categoryName, setCategoryName] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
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

  async function persist(
    items: ManagedGalleryItem[],
    message: string,
    categories: GalleryCategory[] = record?.categories ?? [],
    closeEditor = true,
  ) {
    if (!record || lock.current) return false;
    lock.current = true;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const response = await fetch("/api/admin/gallery", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items, categories, revision: record.revision }),
      });
      const data = await response.json();
      if (!response.ok)
        throw new Error(data.error || "Could not save the gallery.");
      setRecord(data);
      if (closeEditor) setEditor(null);
      setNotice(message);
      return true;
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Could not save the gallery.",
      );
      return false;
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }

  async function createCategory(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!record || lock.current || uploading) return;
    const label = categoryName.trim();
    const slug =
      createGalleryCategorySlug(label) || `category-${crypto.randomUUID()}`;
    if (!label) {
      setError("Enter a category name.");
      return;
    }
    if (
      slug === "all" ||
      record.categories.some(
        (category) =>
          category.slug === slug ||
          category.label.toLowerCase() === label.toLowerCase(),
      )
    ) {
      setError("Choose a unique category name other than All.");
      return;
    }
    if (
      await persist(
        record.items,
        `Category "${label}" created. You can now add photos to it.`,
        [...record.categories, { slug, label }],
        false,
      )
    ) {
      setCategoryName("");
      setActiveCategory(slug);
      setEditor((current) => (current ? { ...current, category: slug } : null));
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
  const visibleItems =
    record?.items.filter(
      (item) => activeCategory === "all" || item.category === activeCategory,
    ) ?? [];

  return (
    <div className="w-full space-y-6">
      <div className="flex flex-col gap-4 rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-900">
            Gallery
          </h1>
          <p className="mt-2 text-sm text-zinc-500">
            Create categories and organize your gallery photos and videos.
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
                category:
                  activeCategory === "all"
                    ? record!.categories[0].slug
                    : activeCategory,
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
                category:
                  activeCategory === "all"
                    ? record!.categories[0].slug
                    : activeCategory,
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
      {record && (
        <section
          aria-label="Gallery categories"
          className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm"
        >
          <h2 className="text-xl font-semibold text-zinc-900">Categories</h2>
          <p className="mt-2 text-sm text-zinc-500">
            Select a category to view its media or add photos directly to it.
          </p>
          <form
            onSubmit={createCategory}
            aria-label="Create gallery category"
            className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end"
          >
            <label
              className="block flex-1 text-sm font-medium text-zinc-700"
              htmlFor="category-name"
            >
              Category name
              <input
                id="category-name"
                required
                maxLength={80}
                disabled={disabled}
                value={categoryName}
                onChange={(event) => setCategoryName(event.target.value)}
                placeholder="e.g. Events"
                className={inputClass}
              />
            </label>
            <button
              type="submit"
              disabled={disabled || record.categories.length >= 100}
              className={`${buttonClass} bg-primary hover:bg-primary-hover text-white`}
            >
              <Plus className="h-4 w-4" /> Create category
            </button>
          </form>
          <div
            aria-label="Filter gallery by category"
            className="mt-5 flex flex-wrap gap-2"
          >
            {[{ slug: "all", label: "All" }, ...record.categories].map(
              (category) => (
                <button
                  key={category.slug}
                  type="button"
                  aria-pressed={activeCategory === category.slug}
                  disabled={disabled || !!editor}
                  onClick={() => setActiveCategory(category.slug)}
                  className={`${buttonClass} border ${activeCategory === category.slug ? "border-primary bg-primary/10 text-primary" : "border-zinc-200 text-zinc-700 hover:bg-zinc-50"}`}
                >
                  {category.label} (
                  {category.slug === "all"
                    ? record.items.length
                    : record.items.filter(
                        (item) => item.category === category.slug,
                      ).length}
                  )
                </button>
              ),
            )}
          </div>
        </section>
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
                  {record?.categories.map((category) => (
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
              {activeCategory === "all"
                ? "All photos and videos"
                : record.categories.find(
                    (category) => category.slug === activeCategory,
                  )?.label}{" "}
              ({visibleItems.length})
            </h2>
            {visibleItems.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-zinc-300 bg-white py-16 text-center text-zinc-500">
                <Images className="mx-auto mb-3 h-8 w-8" />
                <p>
                  No media in this category yet. Add a photo or video to get
                  started.
                </p>
              </div>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {visibleItems.map((item) => (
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
                            record.categories.find(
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
