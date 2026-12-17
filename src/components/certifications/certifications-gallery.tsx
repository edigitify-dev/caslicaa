"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  ArrowDownToLine,
  ArrowUpRight,
  FileText,
  Maximize2,
  X,
} from "lucide-react";
import { CmsText } from "@/components/cms/content";
import { certificateDate, type Certificate } from "@/lib/certifications-shared";

export function CertificationsGallery({ items }: { items: Certificate[] }) {
  const [selected, setSelected] = useState<Certificate | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!selected) return;
    const element = dialog.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    element?.showModal();
    return () => {
      element?.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [selected]);

  return (
    <>
      <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:gap-x-10">
        {items.map((item) => (
          <article key={item.id} className="group min-w-0">
            <div className="relative overflow-hidden rounded-2xl border border-zinc-200/80 bg-[#f5f7f5] p-5 sm:p-8">
              {item.image ? (
                <button
                  type="button"
                  onClick={() => setSelected(item)}
                  aria-label={`View ${item.title}`}
                  className="relative block w-full cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#17483b]"
                >
                  <div className="relative aspect-[4/5] rounded-sm bg-white shadow-[0_8px_28px_-12px_rgba(24,62,50,.18)] transition-transform duration-500 motion-safe:group-hover:-translate-y-1">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      unoptimized
                      className="object-contain p-3 sm:p-5"
                      sizes="(min-width: 1280px) 520px, (min-width: 768px) 44vw, 88vw"
                    />
                  </div>
                  <span className="absolute right-3 bottom-3 flex size-11 items-center justify-center rounded-full border border-[#17483b]/10 bg-white text-[#17483b] shadow-sm">
                    <Maximize2 aria-hidden="true" className="size-4" />
                  </span>
                </button>
              ) : (
                <a
                  href={item.document}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Download ${item.title} PDF`}
                  className="flex aspect-[4/5] flex-col items-center justify-center rounded-sm border border-zinc-200/70 bg-white px-6 text-center shadow-[0_8px_28px_-12px_rgba(24,62,50,.12)] transition-colors hover:bg-zinc-50"
                >
                  <FileText
                    aria-hidden="true"
                    strokeWidth={1}
                    className="size-14 text-[#17483b]/50"
                  />
                  <span className="mt-4 text-sm font-medium text-zinc-400">
                    PDF
                  </span>
                </a>
              )}
            </div>
            <div className="pt-5">
              <h2 className="text-xl leading-snug font-medium tracking-tight break-words text-zinc-900 sm:text-2xl">
                {item.title}
              </h2>
              {item.issuer && (
                <p className="mt-2 text-sm break-words text-zinc-500">
                  {item.issuer}
                </p>
              )}
              {item.description && (
                <p className="mt-3 max-w-xl text-sm leading-7 whitespace-pre-line text-zinc-600">
                  {item.description}
                </p>
              )}
              {(item.number || item.issuedOn || item.expiresOn) && (
                <dl className="mt-5 grid grid-cols-2 gap-x-5 gap-y-4 border-t border-zinc-200/80 pt-5 text-xs">
                  {item.number && (
                    <div className="col-span-2">
                      <dt className="text-[#80867b]">
                        <CmsText>Certificate number</CmsText>
                      </dt>
                      <dd className="mt-1 font-medium break-all text-[#284b3e]">
                        {item.number}
                      </dd>
                    </div>
                  )}
                  {item.issuedOn && (
                    <div>
                      <dt className="text-[#80867b]">
                        <CmsText>Issued</CmsText>
                      </dt>
                      <dd className="mt-1 text-[#284b3e]">
                        <time dateTime={item.issuedOn}>
                          {certificateDate(item.issuedOn)}
                        </time>
                      </dd>
                    </div>
                  )}
                  {item.expiresOn && (
                    <div>
                      <dt className="text-[#80867b]">
                        <CmsText>Valid until</CmsText>
                      </dt>
                      <dd className="mt-1 text-[#284b3e]">
                        <time dateTime={item.expiresOn}>
                          {certificateDate(item.expiresOn)}
                        </time>
                      </dd>
                    </div>
                  )}
                </dl>
              )}
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
                {item.image && (
                  <button
                    type="button"
                    onClick={() => setSelected(item)}
                    className="inline-flex min-h-11 items-center gap-3 border-b border-[#17483b]/30 text-sm font-medium text-[#17483b] transition-colors hover:border-[#17483b]"
                  >
                    <CmsText>View certificate</CmsText>
                    <ArrowUpRight aria-hidden="true" className="size-4" />
                  </button>
                )}
                {item.document && (
                  <a
                    href={item.document}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-3 border-b border-[#17483b]/30 text-sm font-medium text-[#17483b] transition-colors hover:border-[#17483b]"
                  >
                    <CmsText>Download PDF</CmsText>
                    <ArrowDownToLine aria-hidden="true" className="size-4" />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-labelledby="certificate-preview-title"
        onClose={() => setSelected(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        className="fixed inset-0 m-auto h-[92dvh] max-h-none w-[94vw] max-w-5xl overflow-hidden rounded-2xl border-0 bg-white p-0 shadow-2xl backdrop:bg-[#071e17]/85 backdrop:backdrop-blur-sm"
      >
        {selected && (
          <div className="flex h-full flex-col">
            <div className="flex shrink-0 items-center justify-between gap-4 border-b border-zinc-200 px-5 py-4">
              <h2
                id="certificate-preview-title"
                className="min-w-0 text-sm font-semibold break-words text-[#17483b]"
              >
                {selected.title}
              </h2>
              <button
                type="button"
                onClick={() => dialog.current?.close()}
                aria-label="Close certificate preview"
                className="flex size-11 shrink-0 items-center justify-center rounded-full border border-[#d6dacd] text-[#17483b] hover:bg-white"
              >
                <X className="size-5" />
              </button>
            </div>
            <div className="relative m-3 min-h-0 flex-1 sm:m-6">
              <Image
                src={selected.image}
                alt={selected.title}
                fill
                unoptimized
                className="object-contain"
                sizes="94vw"
              />
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
