"use client";

import { CmsText, CmsImage as Image } from "@/components/cms/content";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Play, Search, X } from "lucide-react";

import { type GalleryCategory, type GalleryItem } from "@/config/gallery";

const EASE = [0.16, 1, 0.3, 1] as const;
const ALL = "all";

type LightboxState = { items: GalleryItem[]; index: number } | null;

// ─────────────────────────────────────────────────────────────────────────────
// Lazy image — native lazy loading + skeleton shimmer + fade-in on load
// ─────────────────────────────────────────────────────────────────────────────
function LazyImage({
  src,
  alt,
  sizes,
  className = "",
  priority = false,
}: {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
}) {
  const [loaded, setLoaded] = useState(false);
  return (
    <>
      {!loaded && (
        <div
          aria-hidden
          className="absolute inset-0 animate-pulse bg-zinc-200"
        />
      )}
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        unoptimized={src.startsWith("https://")}
        loading={priority ? undefined : "lazy"}
        onLoad={() => setLoaded(true)}
        className={`transition-opacity duration-500 ${
          loaded ? "opacity-100" : "opacity-0"
        } ${className}`}
      />
    </>
  );
}

function GalleryThumbnail({
  item,
  sizes,
  className = "",
}: {
  item: GalleryItem;
  sizes: string;
  className?: string;
}) {
  if (item.mediaType !== "video") {
    return (
      <LazyImage
        src={item.src}
        alt={item.alt}
        sizes={sizes}
        className={className}
      />
    );
  }
  return (
    <>
      <video
        src={item.src}
        muted
        playsInline
        preload="metadata"
        aria-hidden="true"
        tabIndex={-1}
        className={`pointer-events-none absolute inset-0 h-full w-full object-cover ${className}`}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/15"
      >
        <span className="rounded-full bg-black/60 p-3 text-white">
          <Play className="h-5 w-5 fill-current" />
        </span>
      </span>
    </>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Round arrow button used by the lightbox
// ─────────────────────────────────────────────────────────────────────────────
function ArrowButton({
  direction,
  onClick,
  className = "",
}: {
  direction: "prev" | "next";
  onClick: () => void;
  className?: string;
}) {
  const Icon = direction === "prev" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === "prev" ? "Previous" : "Next"}
      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition-all duration-200 hover:bg-white hover:text-zinc-900 focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:outline-none active:scale-95 ${className}`}
    >
      <Icon className="h-5 w-5" strokeWidth={2} />
    </button>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Lightbox — full-screen preview with arrows, keyboard, swipe and thumbnails
// ─────────────────────────────────────────────────────────────────────────────
function Lightbox({
  state,
  onClose,
  onChange,
}: {
  state: NonNullable<LightboxState>;
  onClose: () => void;
  onChange: (index: number) => void;
}) {
  const { items, index } = state;
  const item = items[index];
  const total = items.length;
  const thumbsRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const go = useCallback(
    (dir: 1 | -1) => onChange((index + dir + total) % total),
    [index, total, onChange],
  );

  // Keyboard + body scroll lock + initial focus
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      // Let the native player use its arrow keys for seeking and volume.
      else if (e.target instanceof HTMLVideoElement) return;
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [go, onClose]);

  // Keep the active thumbnail in view
  useEffect(() => {
    const el = thumbsRef.current?.children[index] as HTMLElement | undefined;
    el?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  }, [index]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={item.caption}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[100] flex flex-col bg-zinc-950/95 backdrop-blur-sm"
    >
      {/* Top bar */}
      <div className="flex items-center justify-between px-4 py-3 sm:px-6">
        <span className="font-mono text-xs font-bold tracking-wider text-white/70">
          {String(index + 1).padStart(2, "0")} /{" "}
          {String(total).padStart(2, "0")}
        </span>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close preview"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white hover:text-zinc-900 focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:outline-none"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Stage */}
      <div
        className="relative min-h-0 flex-1 px-4 sm:px-20"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={item.id ?? item.src}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.2, ease: EASE }}
            drag={item.mediaType === "video" ? false : "x"}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.25}
            onDragEnd={(_, info) => {
              if (info.offset.x < -80) go(1);
              else if (info.offset.x > 80) go(-1);
            }}
            className={`relative h-full w-full ${item.mediaType === "video" ? "" : "cursor-grab active:cursor-grabbing"}`}
          >
            {item.mediaType === "video" ? (
              <video
                src={item.src}
                controls
                playsInline
                preload="metadata"
                aria-label={item.alt || item.caption}
                className="h-full w-full object-contain"
              >
                <a href={item.src}>Open video</a>
              </video>
            ) : (
              <Image
                src={item.src}
                alt={item.alt}
                fill
                priority
                unoptimized={item.src.startsWith("https://")}
                sizes="100vw"
                draggable={false}
                className="object-contain select-none"
              />
            )}
          </motion.div>
        </AnimatePresence>

        {total > 1 && (
          <>
            <ArrowButton
              direction="prev"
              onClick={() => go(-1)}
              className="absolute top-1/2 left-3 hidden -translate-y-1/2 sm:flex"
            />
            <ArrowButton
              direction="next"
              onClick={() => go(1)}
              className="absolute top-1/2 right-3 hidden -translate-y-1/2 sm:flex"
            />
          </>
        )}
      </div>

      {/* Caption + mobile arrows */}
      <div className="flex items-center justify-center gap-4 px-4 py-4">
        {total > 1 && (
          <ArrowButton
            direction="prev"
            onClick={() => go(-1)}
            className="sm:hidden"
          />
        )}
        <p className="max-w-xl text-center text-sm font-medium text-white/90">
          <CmsText>{item.caption}</CmsText>
          {item.subtitle && (
            <span className="mt-0.5 block text-xs font-normal text-white/60">
              <CmsText>{item.subtitle}</CmsText>
            </span>
          )}
        </p>
        {total > 1 && (
          <ArrowButton
            direction="next"
            onClick={() => go(1)}
            className="sm:hidden"
          />
        )}
      </div>

      {/* Thumbnails */}
      {total > 1 && (
        <div
          ref={thumbsRef}
          className="scrollbar-hide flex gap-2 overflow-x-auto px-4 pb-5 sm:justify-center sm:px-6"
        >
          {items.map((t, i) => (
            <button
              key={t.id ?? `${t.src}-${i}`}
              type="button"
              onClick={() => onChange(i)}
              aria-label={`View ${t.mediaType === "video" ? "video" : "image"} ${i + 1}: ${t.alt}`}
              aria-current={i === index}
              className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition-all duration-200 sm:h-16 sm:w-24 ${
                i === index
                  ? "border-white opacity-100"
                  : "border-transparent opacity-50 hover:opacity-90"
              }`}
            >
              <GalleryThumbnail
                item={{ ...t, alt: "" }}
                sizes="96px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </motion.div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Gallery — category filter + search + media grid + shared lightbox
// ─────────────────────────────────────────────────────────────────────────────
export function GalleryView({
  items: galleryItems,
  categories,
}: {
  items: GalleryItem[];
  categories: GalleryCategory[];
}) {
  const [active, setActive] = useState<string>(ALL);
  const [query, setQuery] = useState("");
  const [lightbox, setLightbox] = useState<LightboxState>(null);

  // Only show tabs for categories that actually have media
  const tabs = useMemo(
    () => [
      { slug: ALL, label: "All", count: galleryItems.length },
      ...categories
        .map((c) => ({
          slug: c.slug,
          label: c.label,
          count: galleryItems.filter((i) => i.category === c.slug).length,
        }))
        .filter((t) => t.count > 0),
    ],
    [galleryItems, categories],
  );

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return galleryItems.filter((i) => {
      if (active !== ALL && i.category !== active) return false;
      if (!q) return true;
      return `${i.caption} ${i.subtitle ?? ""} ${i.alt}`
        .toLowerCase()
        .includes(q);
    });
  }, [active, query, galleryItems]);

  const open = useCallback(
    (index: number) => setLightbox({ items: visible, index }),
    [visible],
  );
  const close = useCallback(() => setLightbox(null), []);
  const change = useCallback(
    (index: number) => setLightbox((s) => (s ? { ...s, index } : s)),
    [],
  );

  return (
    <section className="bg-white py-10 md:py-14">
      <div className="mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
        {/* Filter pills + search */}
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Filter gallery by category"
            className="scrollbar-hide -mx-5 flex gap-2.5 overflow-x-auto px-5 sm:mx-0 sm:px-0"
          >
            {tabs.map((t) => {
              const selected = t.slug === active;
              return (
                <button
                  key={t.slug}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActive(t.slug)}
                  className={`focus-visible:ring-primary/50 inline-flex shrink-0 items-center gap-2.5 rounded-full border py-2 pr-2 pl-5 text-xs font-semibold transition-all duration-200 focus-visible:ring-2 focus-visible:outline-none ${
                    selected
                      ? "border-[#17382f] bg-[#17382f] text-white shadow-sm"
                      : "border-zinc-200 bg-white text-zinc-700 hover:border-[#17382f]"
                  }`}
                >
                  <CmsText>{t.label}</CmsText>
                  <span
                    className={`flex h-6 min-w-6 items-center justify-center rounded-full px-1.5 font-mono text-[11px] ${
                      selected
                        ? "bg-white/15 text-white"
                        : "bg-zinc-100 text-zinc-500"
                    }`}
                  >
                    {t.count}
                  </span>
                </button>
              );
            })}
          </div>

          <label className="relative block w-full lg:w-[320px]">
            <span className="sr-only">Search the gallery</span>
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-zinc-400"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search industry or facility..."
              className="focus:border-primary/40 focus:ring-primary/20 h-11 w-full rounded-full border border-transparent bg-zinc-100 pr-4 pl-11 text-xs text-zinc-900 transition-colors outline-none placeholder:text-zinc-400 focus:bg-white focus:ring-2"
            />
          </label>
        </div>

        {/* Photo and video grid */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((item, i) => (
              <motion.div
                key={item.id ?? `${item.src}-${i}`}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: EASE }}
              >
                <button
                  type="button"
                  onClick={() => open(i)}
                  aria-label={`Preview${item.mediaType === "video" ? " video" : ""}: ${item.alt}`}
                  className="group focus-visible:ring-primary/50 relative block aspect-[4/3] w-full overflow-hidden rounded-xl bg-zinc-100 text-left shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl focus-visible:ring-2 focus-visible:outline-none"
                >
                  <GalleryThumbnail
                    item={item}
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {visible.length === 0 && (
          <div className="py-20 text-center text-sm text-zinc-500">
            <CmsText>No photos or videos match your search.</CmsText>
          </div>
        )}
      </div>

      <AnimatePresence>
        {lightbox && (
          <Lightbox state={lightbox} onClose={close} onChange={change} />
        )}
      </AnimatePresence>
    </section>
  );
}
