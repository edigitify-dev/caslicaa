import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import {
  ArrowUpRight,
  Images,
  Star,
  Tag,
  FileText,
} from "lucide-react";
import { galleryItems, galleryCategories } from "@/config/gallery";

export default async function AdminGalleryPage() {
  const session = await getSession();
  if (!session) redirect("/admin/login");

  const categoryMap = Object.fromEntries(
    galleryCategories.map((c) => [c.slug, c.label])
  );

  return (
    <div className="w-full space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
            Gallery
          </h1>
          <p className="mt-1 text-sm text-zinc-500">
            {galleryItems.length} photos across {galleryCategories.length}{" "}
            categories. Edit captions &amp; subtitles in{" "}
            <code className="rounded bg-zinc-100 px-1.5 py-0.5 text-xs font-mono text-zinc-700">
              src/config/gallery.ts
            </code>
          </p>
        </div>
        <Link
          href="/gallery"
          target="_blank"
          className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm font-medium text-zinc-700 shadow-sm transition hover:border-zinc-300 hover:bg-zinc-50"
        >
          Preview live gallery
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Category chips */}
      <div className="flex flex-wrap gap-2">
        {galleryCategories.map((cat) => {
          const count = galleryItems.filter(
            (i) => i.category === cat.slug
          ).length;
          return (
            <span
              key={cat.slug}
              className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-medium text-zinc-600 shadow-sm"
            >
              <Tag className="h-3 w-3" />
              {cat.label}
              <span className="ml-0.5 rounded-full bg-zinc-100 px-1.5 py-0.5 text-[10px] font-bold text-zinc-500">
                {count}
              </span>
            </span>
          );
        })}
      </div>

      {/* Info banner */}
      <div className="rounded-2xl border border-blue-100 bg-blue-50 px-5 py-4 text-sm text-blue-800">
        <p className="font-semibold">How to manage gallery photos</p>
        <ul className="mt-2 list-disc space-y-1 pl-4 text-blue-700">
          <li>
            Open{" "}
            <code className="rounded bg-blue-100 px-1 font-mono text-xs">
              src/config/gallery.ts
            </code>{" "}
            to add, remove or reorder photos.
          </li>
          <li>
            Set <strong>caption</strong> and <strong>subtitle</strong> — they
            appear in the lightbox when a photo is expanded.
          </li>
          <li>
            Leave <strong>subtitle</strong> blank to show no sub-label (the
            card itself stays clean).
          </li>
          <li>
            Mark <strong>featured: true</strong> to include a photo in the
            highlighted mosaic at the top of the gallery.
          </li>
        </ul>
      </div>

      {/* Gallery grid */}
      <section>
        <h2 className="mb-4 text-base font-bold tracking-tight text-zinc-700">
          All photos ({galleryItems.length})
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {galleryItems.map((item, idx) => (
            <div
              key={`${item.src}-${idx}`}
              className="group overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm"
            >
              {/* Thumbnail */}
              <div className="relative aspect-[4/3] overflow-hidden bg-zinc-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.src}
                  alt={item.alt}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {item.featured && (
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-amber-400/90 px-2 py-0.5 text-[10px] font-bold text-amber-900 backdrop-blur-sm">
                    <Star className="h-3 w-3" />
                    Featured
                  </span>
                )}
                <span className="absolute top-3 right-3 rounded-full bg-black/50 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur-sm">
                  {categoryMap[item.category] ?? item.category}
                </span>
              </div>

              {/* Meta */}
              <div className="p-4">
                <div className="flex items-start gap-2">
                  <Images className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400" />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-zinc-800">
                      {item.caption}
                    </p>
                    {item.subtitle ? (
                      <p className="mt-0.5 text-xs text-zinc-500">
                        {item.subtitle}
                      </p>
                    ) : (
                      <p className="mt-0.5 text-xs italic text-zinc-300">
                        No subtitle
                      </p>
                    )}
                  </div>
                </div>
                <div className="mt-3 flex items-center gap-2 border-t border-zinc-100 pt-3 text-[11px] text-zinc-400">
                  <FileText className="h-3 w-3" />
                  <span className="truncate font-mono">{item.src}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
