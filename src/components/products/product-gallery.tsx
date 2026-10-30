"use client";

import { CmsText } from "@/components/cms/content";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

import { ContentImage as Image } from "@/components/ui/content-image";
import type { ProductGalleryItem } from "@/config/products";

export function isProductCutout(url: string) {
  return url.startsWith("/products/") && url !== "/products/5.png";
}

const VISIBLE_THUMBS = 4;

const arrowButton =
  "focus-visible:outline-primary absolute top-1/2 z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-xl bg-white text-zinc-800 shadow-[0_8px_24px_-8px_rgba(21,45,38,0.35)] transition-all hover:bg-[#152d26] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-95";

export function ProductGallery({
  images,
  title,
}: {
  images: ProductGalleryItem[];
  title: string;
}) {
  const [selected, setSelected] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const active = images[selected];

  useEffect(() => {
    const element = dialog.current;
    if (!element || !expanded) return;
    const previousOverflow = document.body.style.overflow;
    element.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      element.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [expanded]);

  const changeImage = (direction: number) => {
    setSelected((index) => (index + direction + images.length) % images.length);
  };

  if (!active) return null;

  return (
    <div className="grid min-w-0 gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-4">
      {/* Stage */}
      <figure className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-[radial-gradient(ellipse_at_50%_40%,#ffffff_0%,#dfeae4_90%)] ring-1 ring-zinc-900/5">
        <Image
          key={active.url}
          src={active.url}
          alt={active.alt}
          fill
          preload={selected === 0}
          sizes="(max-width: 1023px) 100vw, 46vw"
          className={
            isProductCutout(active.url)
              ? "object-contain p-6 sm:p-8"
              : "object-cover"
          }
        />

        <button
          type="button"
          onClick={() => setExpanded(true)}
          aria-label="Expand product image"
          className="focus-visible:outline-primary absolute inset-0 cursor-zoom-in focus-visible:outline-2 focus-visible:-outline-offset-4"
        />

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => changeImage(-1)}
              aria-label="Previous image"
              className={`${arrowButton} left-3`}
            >
              <ChevronLeft aria-hidden="true" className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => changeImage(1)}
              aria-label="Next image"
              className={`${arrowButton} right-3`}
            >
              <ChevronRight aria-hidden="true" className="size-5" />
            </button>
          </>
        )}

        <figcaption className="sr-only">
          <CmsText>{active.caption}</CmsText>
        </figcaption>
      </figure>

      {/* Thumbnails: vertical rail on desktop, scrolling row on mobile */}
      {images.length > 1 && (
        <div
          role="group"
          aria-label="Product gallery thumbnails"
          className="scrollbar-hide flex gap-3 overflow-x-auto sm:flex-col sm:overflow-visible"
        >
          {images.slice(0, VISIBLE_THUMBS).map((item, index) => (
            <button
              key={item.url}
              type="button"
              aria-label={`Show ${item.alt}`}
              aria-pressed={index === selected}
              onClick={() => setSelected(index)}
              className={`focus-visible:outline-primary relative h-16 w-[86px] shrink-0 overflow-hidden rounded-xl border-2 bg-white shadow-[0_6px_16px_-8px_rgba(21,45,38,0.4)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${
                index === selected
                  ? "border-[#0f4a3a]"
                  : "border-white hover:border-zinc-300"
              }`}
            >
              <Image
                src={item.url}
                alt=""
                fill
                sizes="86px"
                className={
                  isProductCutout(item.url)
                    ? "object-contain p-1.5"
                    : "object-cover"
                }
              />
            </button>
          ))}
          {images.length > VISIBLE_THUMBS && (
            <button
              type="button"
              aria-label={`Show ${images.length - VISIBLE_THUMBS} more images`}
              onClick={() => {
                setSelected(VISIBLE_THUMBS);
                setExpanded(true);
              }}
              className="focus-visible:outline-primary flex h-16 w-[86px] shrink-0 items-center justify-center rounded-xl border border-zinc-200 bg-white text-sm font-medium text-zinc-600 transition-colors hover:border-zinc-400 focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              +{images.length - VISIBLE_THUMBS}
            </button>
          )}
        </div>
      )}

      <dialog
        ref={dialog}
        aria-label={`${title} image gallery`}
        onCancel={() => setExpanded(false)}
        onClose={() => setExpanded(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setExpanded(false);
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            changeImage(-1);
          }
          if (event.key === "ArrowRight") {
            event.preventDefault();
            changeImage(1);
          }
        }}
        className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-[#101d18]/98 p-5 text-white backdrop:bg-[#101d18] open:flex open:flex-col sm:p-8 lg:px-14"
      >
        <div className="flex items-center justify-between gap-5 pb-5">
          <p className="max-w-[80%] text-sm text-white/75">
            <CmsText>{title}</CmsText>
          </p>
          <button
            autoFocus
            type="button"
            onClick={() => setExpanded(false)}
            aria-label="Close fullscreen view"
            className="flex size-11 shrink-0 items-center justify-center text-white/70 hover:text-white focus-visible:outline-2 focus-visible:outline-white"
          >
            <X aria-hidden="true" className="size-6" strokeWidth={1.5} />
          </button>
        </div>
        <div className="pointer-events-none relative min-h-0 flex-1">
          {expanded && (
            <Image
              src={active.url}
              alt={active.alt}
              fill
              sizes="95vw"
              className="object-contain"
            />
          )}
        </div>
        <div className="grid grid-cols-[auto_1fr_auto] items-center gap-3 pt-5 sm:gap-8">
          <button
            type="button"
            onClick={() => changeImage(-1)}
            aria-label="Previous image"
            disabled={images.length < 2}
            className="flex size-11 items-center justify-center border border-white/25 text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white disabled:opacity-30"
          >
            <ChevronLeft aria-hidden="true" className="size-5" />
          </button>
          <div
            className="min-w-0 text-center"
            aria-live="polite"
            aria-atomic="true"
          >
            <p className="text-xs leading-5 text-white/75 sm:text-sm">
              <CmsText>{active.caption}</CmsText>
            </p>
            <p className="mt-1 text-[11px] text-white/45 tabular-nums">
              {selected + 1}
              <CmsText> / </CmsText>
              {images.length}
            </p>
          </div>
          <button
            type="button"
            onClick={() => changeImage(1)}
            aria-label="Next image"
            disabled={images.length < 2}
            className="flex size-11 items-center justify-center border border-white/25 text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white disabled:opacity-30"
          >
            <ChevronRight aria-hidden="true" className="size-5" />
          </button>
        </div>
      </dialog>
    </div>
  );
}
