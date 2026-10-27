"use client";

import { CmsText, CmsImage as Image } from "@/components/cms/content";
import { useCallback, useEffect, useRef, useState } from "react";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import {
  galleryCategories,
  galleryItems,
  type GalleryItem,
} from "@/config/gallery";

const EASE = [0.16, 1, 0.3, 1] as const;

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
        loading={priority ? undefined : "lazy"}
        onLoad={() => setLoaded(true)}
        className={`transition-opacity duration-500 ${
          loaded ? "opacity-100" : "opacity-0"
        } ${className}`}
      />
    </>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Round arrow button used by the carousel and the lightbox
// ─────────────────────────────────────────────────────────────────────────────
function ArrowButton({
  direction,
  onClick,
  disabled,
  variant = "light",
  className = "",
}: {
  direction: "prev" | "next";
  onClick: () => void;
  disabled?: boolean;
  variant?: "light" | "dark";
  className?: string;
}) {
  const Icon = direction === "prev" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={direction === "prev" ? "Previous" : "Next"}
      className={`focus-visible:ring-primary/50 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-all duration-200 focus-visible:ring-2 focus-visible:outline-none enabled:active:scale-95 disabled:cursor-not-allowed disabled:opacity-30 ${
        variant === "light"
          ? "border-zinc-200 bg-white text-zinc-900 shadow-sm enabled:hover:border-zinc-900 enabled:hover:bg-zinc-900 enabled:hover:text-white"
          : "border-white/20 bg-white/10 text-white backdrop-blur-md enabled:hover:bg-white enabled:hover:text-zinc-900"
      } ${className}`}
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
      aria-label="Image preview"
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
            key={item.src}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.2, ease: EASE }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.25}
            onDragEnd={(_, info) => {
              if (info.offset.x < -80) go(1);
              else if (info.offset.x > 80) go(-1);
            }}
            className="relative h-full w-full cursor-grab active:cursor-grabbing"
          >
            <Image
              src={item.src}
              alt={item.alt}
              fill
              priority
              sizes="100vw"
              draggable={false}
              className="object-contain select-none"
            />
          </motion.div>
        </AnimatePresence>

        {total > 1 && (
          <>
            <ArrowButton
              direction="prev"
              variant="dark"
              onClick={() => go(-1)}
              className="absolute top-1/2 left-3 hidden -translate-y-1/2 sm:flex"
            />
            <ArrowButton
              direction="next"
              variant="dark"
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
            variant="dark"
            onClick={() => go(-1)}
            className="sm:hidden"
          />
        )}
        <p className="max-w-xl text-center text-sm font-medium text-white/90">
          <CmsText>{item.caption}</CmsText>
        </p>
        {total > 1 && (
          <ArrowButton
            direction="next"
            variant="dark"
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
              key={t.src}
              type="button"
              onClick={() => onChange(i)}
              aria-label={`View image ${i + 1}: ${t.alt}`}
              aria-current={i === index}
              className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition-all duration-200 sm:h-16 sm:w-24 ${
                i === index
                  ? "border-white opacity-100"
                  : "border-transparent opacity-50 hover:opacity-90"
              }`}
            >
              <LazyImage
                src={t.src}
                alt=""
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
// Highlights mosaic — 5 featured images in a bento layout
// ─────────────────────────────────────────────────────────────────────────────

function HighlightsSection({
  onOpen,
}: {
  onOpen: (items: GalleryItem[], index: number) => void;
}) {
  const featured = galleryItems.filter((i) => i.featured).slice(0, 5);
  if (featured.length === 0) return null;

  return (
    <section className="border-t border-zinc-200 bg-zinc-50/70 py-16 md:py-24">
      <div className="mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
        <div className="mb-12 max-w-3xl">
          <Reveal>
            <h2 className="mt-2 text-3xl leading-tight font-bold tracking-tight text-zinc-900 sm:text-4xl">
              <CmsText>A closer look at Casilica.</CmsText>
            </h2>
            <p className="mt-3 text-base leading-relaxed font-medium text-zinc-600">
              <CmsText>
                Our plants, our systems and the industries they protect. Tap any
                image to preview it full screen.
              </CmsText>
            </p>
          </Reveal>
        </div>

        <div className="grid auto-rows-[200px] grid-cols-1 gap-4 sm:auto-rows-[220px] sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((item, i) => (
            <Reveal
              key={item.src}
              delay={0.05 * i}
              className={`${i === 0 ? "sm:col-span-2 sm:row-span-2" : ""} flex`}
            >
              <button
                type="button"
                onClick={() => onOpen(featured, i)}
                aria-label={`Preview: ${item.alt}`}
                className="group focus-visible:ring-primary/50 relative h-full w-full overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 text-left shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl focus-visible:ring-2 focus-visible:outline-none"
              >
                <LazyImage
                  src={item.src}
                  alt={item.alt}
                  sizes={
                    i === 0
                      ? "(min-width: 1024px) 50vw, 100vw"
                      : "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  }
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-zinc-950/10 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
                  <p className="text-sm leading-snug font-bold text-white sm:text-base">
                    <CmsText>{item.caption}</CmsText>
                  </p>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition-colors group-hover:bg-white group-hover:text-zinc-900">
                    <Maximize2 className="h-3.5 w-3.5" />
                  </span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Export — both sections + the shared lightbox
// ─────────────────────────────────────────────────────────────────────────────
export function AboutGallery() {
  const [lightbox, setLightbox] = useState<LightboxState>(null);

  const open = useCallback(
    (items: GalleryItem[], index: number) => setLightbox({ items, index }),
    [],
  );
  const close = useCallback(() => setLightbox(null), []);
  const change = useCallback(
    (index: number) => setLightbox((s) => (s ? { ...s, index } : s)),
    [],
  );

  return (
    <>
      <HighlightsSection onOpen={open} />

      <AnimatePresence>
        {lightbox && (
          <Lightbox state={lightbox} onClose={close} onChange={change} />
        )}
      </AnimatePresence>
    </>
  );
}
