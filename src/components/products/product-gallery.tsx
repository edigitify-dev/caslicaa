"use client";

import { CmsText } from "@/components/cms/content";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

import { ContentImage as Image } from "@/components/ui/content-image";
import type { ProductGalleryItem } from "@/config/products";
import styles from "./product-gallery.module.css";

export function isProductCutout(url: string) {
  return url.startsWith("/products/") && url !== "/products/5.png";
}

const VISIBLE_THUMBS = 4;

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
      <figure
        className={`${styles.surface} relative isolate aspect-[4/3] overflow-hidden rounded-3xl ring-1 ring-zinc-900/5`}
      >
        <Image
          key={active.url}
          src={active.url}
          alt={active.alt}
          fill
          preload={selected === 0}
          sizes="(max-width: 1023px) 100vw, 46vw"
          className={
            isProductCutout(active.url)
              ? "object-contain p-6 mix-blend-multiply sm:p-8"
              : "object-contain mix-blend-multiply"
          }
        />

        <button
          type="button"
          onClick={() => setExpanded(true)}
          aria-label="Expand product image"
          className="focus-visible:outline-primary absolute inset-0 cursor-zoom-in focus-visible:outline-2 focus-visible:-outline-offset-4"
        />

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
                    : "object-contain"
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
        className={`${styles.surface} fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none p-5 open:flex open:flex-col sm:p-8 lg:px-14`}
      >
        <div className="flex items-center justify-between gap-5 pb-5">
          <p className="max-w-[80%] text-sm text-zinc-600">
            <CmsText>{title}</CmsText>
          </p>
          <button
            autoFocus
            type="button"
            onClick={() => setExpanded(false)}
            aria-label="Close fullscreen view"
            className="flex size-11 shrink-0 items-center justify-center text-zinc-600 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-zinc-900"
          >
            <X aria-hidden="true" className="size-6" strokeWidth={1.5} />
          </button>
        </div>
        <div className="relative flex min-h-0 flex-1 items-center gap-2 sm:gap-4">
          {images.length > 1 && (
            <button
              type="button"
              onClick={() => changeImage(-1)}
              aria-label="Previous image"
              className="flex size-11 shrink-0 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 transition-colors hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-900"
            >
              <ChevronLeft aria-hidden="true" className="size-6" />
            </button>
          )}
          <div className="pointer-events-none relative h-full min-w-0 flex-1">
            {expanded && (
              <Image
                key={active.url}
                src={active.url}
                alt={active.alt}
                fill
                sizes="95vw"
                className="object-contain"
              />
            )}
          </div>
          {images.length > 1 && (
            <button
              type="button"
              onClick={() => changeImage(1)}
              aria-label="Next image"
              className="flex size-11 shrink-0 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 transition-colors hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-900"
            >
              <ChevronRight aria-hidden="true" className="size-6" />
            </button>
          )}
        </div>
        <div className="pt-5 text-center" aria-live="polite" aria-atomic="true">
          <p className="text-xs leading-5 text-zinc-600 sm:text-sm">
            <CmsText>{active.caption}</CmsText>
          </p>
          <p className="mt-1 text-[11px] text-zinc-500 tabular-nums">
            {selected + 1}
            <CmsText> / </CmsText>
            {images.length}
          </p>
        </div>
      </dialog>
    </div>
  );
}
