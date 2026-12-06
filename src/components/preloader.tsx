"use client";

import { useEffect, useRef, useState } from "react";

const STORAGE_KEY = "casilica-preloader-last-shown";
const COOLDOWN_MS = 60 * 1000;
const MAX_DURATION_MS = 9000;

function readShouldPlay() {
  if (typeof window === "undefined") return true;
  if (
    window.parent !== window &&
    new URLSearchParams(window.location.search).has("cms-preview")
  )
    return false;
  try {
    const last = window.localStorage.getItem(STORAGE_KEY);
    return !last || Date.now() - Number(last) > COOLDOWN_MS;
  } catch {
    return true;
  }
}

export function Preloader() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Decided once during the first render (before the effect can write to
  // storage), so React Strict Mode's dev-only double effect invocation
  // never re-reads a timestamp this same mount just wrote.
  const shouldPlayRef = useRef<boolean | null>(null);
  if (shouldPlayRef.current === null) {
    shouldPlayRef.current = readShouldPlay();
  }

  useEffect(() => {
    if (!shouldPlayRef.current) {
      setVisible(false);
      return;
    }

    try {
      window.localStorage.setItem(STORAGE_KEY, String(Date.now()));
    } catch {
      // ignore storage errors (e.g. private browsing)
    }

    document.body.style.overflow = "hidden";

    const hide = () => {
      setFading(true);
      window.setTimeout(() => {
        setVisible(false);
        document.body.style.overflow = "";
      }, 500);
    };

    const maxTimer = window.setTimeout(hide, MAX_DURATION_MS);
    const video = videoRef.current;
    video?.addEventListener("ended", hide);
    video?.addEventListener("error", hide);

    return () => {
      window.clearTimeout(maxTimer);
      video?.removeEventListener("ended", hide);
      video?.removeEventListener("error", hide);
      document.body.style.overflow = "";
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      id="site-preloader"
      className={`bg-primary-dark fixed inset-0 z-100 flex items-center justify-center overflow-hidden transition-opacity duration-500 ${
        fading ? "opacity-0" : "opacity-100"
      }`}
    >
      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        className="h-full w-full object-cover md:scale-110"
      >
        <source
          src="/preloader-mobile.mp4"
          type="video/mp4"
          media="(max-width: 767px)"
        />
        <source src="/preloader.mp4" type="video/mp4" />
      </video>
    </div>
  );
}
