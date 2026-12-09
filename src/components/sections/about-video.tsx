"use client";

import { useRef, useState } from "react";
import { Loader2, Play, X } from "lucide-react";
import { CmsImage as Image, CmsText } from "@/components/cms/content";

export function AboutVideo() {
  const [playing, setPlaying] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const playButton = useRef<HTMLButtonElement>(null);
  const player = useRef<HTMLIFrameElement>(null);

  function closeVideo() {
    setPlaying(false);
    setLoaded(false);
    requestAnimationFrame(() => playButton.current?.focus());
  }

  return (
    <section
      aria-labelledby="about-video-heading"
      className="relative isolate mt-12 overflow-hidden rounded-[2rem] border border-[#dce5dd] bg-gradient-to-b from-white via-[#f8faf7] to-[#edf3ee] text-zinc-900 shadow-[0_20px_70px_-35px_rgba(36,73,61,0.2)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(221,235,222,0.35),transparent_65%)]"
      />
      <div className="relative px-6 py-8 text-center sm:px-10 sm:py-10 lg:py-12">
        <div className="mx-auto max-w-3xl">
          <h2
            id="about-video-heading"
            className="text-3xl leading-tight font-medium tracking-[-0.04em] text-[#24493d] sm:text-4xl lg:text-5xl"
          >
            <CmsText>Engineering, in motion.</CmsText>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-zinc-500 sm:text-base">
            <CmsText>
              See how Casilica brings AI-driven dehumidifier design and
              selection to life.
            </CmsText>
          </p>
        </div>
      </div>

      <div className="relative mx-4 mb-4 overflow-hidden rounded-[1.25rem] border border-zinc-900/10 bg-black shadow-[0_12px_32px_-12px_rgba(20,40,30,0.2)] sm:mx-6 sm:mb-6 lg:mx-8 lg:mb-8">
        <div className="relative aspect-video">
          {playing ? (
            <>
              {!loaded && (
                <div
                  role="status"
                  className="absolute inset-0 flex items-center justify-center gap-3 bg-[#f3f7f2] text-sm text-zinc-600"
                >
                  <Loader2
                    aria-hidden="true"
                    className="h-5 w-5 animate-spin motion-reduce:animate-none"
                  />
                  <CmsText>Loading video…</CmsText>
                </div>
              )}
              <iframe
                ref={player}
                src="https://www.youtube-nocookie.com/embed/jiuLCGiUabg?autoplay=1&rel=0&playsinline=1"
                title="Casilica: AI-driven dehumidifier design and selection"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                onLoad={() => {
                  setLoaded(true);
                  player.current?.focus();
                }}
                className="absolute inset-0 h-full w-full border-0"
              />
            </>
          ) : (
            <button
              ref={playButton}
              type="button"
              onClick={() => setPlaying(true)}
              aria-label="Watch the film"
              className="group absolute inset-0 h-full w-full cursor-pointer text-start focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-emerald-200"
            >
              <Image
                src="/about/casilica-video-poster.webp"
                alt=""
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1800px) 85vw, 1560px"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.025] motion-reduce:transform-none motion-reduce:transition-none"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/5 to-transparent"
              />
              <span className="absolute start-5 bottom-5 flex items-center gap-4 sm:start-8 sm:bottom-8 sm:gap-5 lg:start-10 lg:bottom-10">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/80 bg-white text-[#24493d] shadow-[0_8px_30px_rgba(0,0,0,0.15)] transition-colors group-hover:bg-[#edf3ee] motion-reduce:transition-none sm:h-16 sm:w-16 lg:h-20 lg:w-20">
                  <Play
                    aria-hidden="true"
                    className="ms-0.5 h-5 w-5 fill-current sm:h-6 sm:w-6"
                    strokeWidth={1.5}
                  />
                </span>
                <span className="text-base font-medium tracking-tight text-white sm:text-xl">
                  <CmsText>Watch the film</CmsText>
                </span>
              </span>
            </button>
          )}
        </div>
        {playing && (
          <div className="flex justify-end border-t border-zinc-200 bg-[#f7faf6] px-3 py-1">
            <button
              type="button"
              onClick={closeVideo}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm text-zinc-600 transition-colors hover:bg-[#e8efe7] hover:text-[#24493d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#24493d] motion-reduce:transition-none"
            >
              <X aria-hidden="true" className="h-4 w-4" />
              <CmsText>Close video</CmsText>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
