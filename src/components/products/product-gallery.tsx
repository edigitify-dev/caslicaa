"use client";




import { CmsText } from "@/components/cms/content";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";

import { ContentImage as Image } from "@/components/ui/content-image";
import type { ProductGalleryItem } from "@/config/products";

export function isProductCutout(url: string) {
  return url.startsWith("/products/") && url !== "/products/5.png";
}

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
    <div className="min-w-0">
      <figure>
        <div className="relative aspect-[5/4] overflow-hidden bg-[#eef0eb]">
          <Image
            key={active.url}
            src={active.url}
            alt={active.alt}
            fill
            preload={selected === 0}
            sizes="(max-width: 1023px) 100vw, (max-width: 1599px) 52vw, 760px"
            className={
              isProductCutout(active.url)
                ? "object-contain p-8 sm:p-12"
                : "object-cover"
            }
          />
          <button
            type="button"
            onClick={() => setExpanded(true)}
            aria-label="Expand product image"
            className="hover:bg-primary focus-visible:outline-primary absolute right-4 bottom-4 flex size-11 items-center justify-center bg-white/95 text-zinc-700 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            <Maximize2
              aria-hidden="true"
              className="size-4"
              strokeWidth={1.5}
            />
          </button>
        </div>
        <figcaption className="flex min-h-14 items-start justify-between gap-5 pt-4 text-xs leading-5 text-zinc-500">
          <span id="product-image-caption">
            <CmsText>{active.caption}</CmsText>
          </span>
          <span
            aria-label={`Image ${selected + 1} of ${images.length}`}
            className="shrink-0 text-[11px] text-zinc-400 tabular-nums"
          >
            <CmsText>{String(selected + 1).padStart(2, "0")}</CmsText>
            <CmsText> /</CmsText>
            <CmsText> </CmsText>
            <CmsText>{String(images.length).padStart(2, "0")}</CmsText>
          </span>
        </figcaption>
      </figure>
      {images.length > 1 && (
        <div
          role="group"
          aria-label="Product gallery thumbnails"
          className="mt-3 grid grid-cols-5 gap-2 sm:gap-3"
        >
          {images.map((item, index) => (
            <button
              key={item.url}
              type="button"
              aria-label={`Show ${item.alt}`}
              aria-pressed={index === selected}
              onClick={() => setSelected(index)}
              className={`focus-visible:outline-primary relative aspect-[4/3] min-w-0 overflow-hidden border-2 bg-[#eef0eb] transition-[border-color,opacity] focus-visible:outline-2 focus-visible:outline-offset-3 ${index === selected ? "border-primary" : "border-transparent opacity-65 hover:opacity-100"}`}
            >
              <Image
                src={item.url}
                alt=""
                fill
                sizes="(max-width: 639px) 17vw, (max-width: 1023px) 18vw, 9vw"
                className={
                  isProductCutout(item.url)
                    ? "object-contain p-2"
                    : "object-cover"
                }
              />
            </button>
          ))}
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
              <CmsText>{selected + 1}</CmsText>
              <CmsText> / </CmsText>
              <CmsText>{images.length}</CmsText>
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
