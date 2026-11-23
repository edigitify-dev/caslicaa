"use client";

import { CmsText } from "@/components/cms/content";
import { Check, ChevronDown, Globe2 } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

import {
  LANGUAGE_EVENT,
  getStoredLanguage,
  setSiteLanguage,
  siteLanguages,
  type SiteLanguageCode,
} from "@/lib/language";

export { siteLanguages };

function subscribe(onChange: () => void) {
  window.addEventListener(LANGUAGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(LANGUAGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

/**
 * Language picker. Deliberately NOT a native <select>: a focused <select>
 * changes its value on arrow keys / wheel / typing, which silently switched
 * the whole site language (English -> Chinese is the next option). Here the
 * language only changes when an option is explicitly clicked / activated.
 */
export function LanguageSwitcher({ mobile = false }: { mobile?: boolean }) {
  const language = useSyncExternalStore<SiteLanguageCode>(
    subscribe,
    getStoredLanguage,
    () => "en",
  );
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const current =
    siteLanguages.find((item) => item.code === language) ?? siteLanguages[0];

  function choose(code: SiteLanguageCode) {
    setOpen(false);
    if (code !== language) setSiteLanguage(code);
  }

  return (
    <div
      ref={rootRef}
      translate="no"
      className={`relative text-xs font-medium text-white ${mobile ? "w-full" : "shrink-0"}`}
    >
      <button
        type="button"
        aria-label={`Choose language, current language: ${current.label}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className={`flex h-10 cursor-pointer items-center gap-2 rounded-lg px-2 transition-colors hover:bg-white/[0.06] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${mobile ? "w-full" : ""}`}
      >
        <Globe2 aria-hidden="true" className="h-4 w-4 shrink-0 text-white/60" />
        <span
          className={
            mobile
              ? "max-w-48 truncate"
              : "min-w-5 text-center text-[11px] tracking-wider"
          }
        >
          {mobile ? (
            <CmsText>{current.label}</CmsText>
          ) : (
            current.code.split("-")[0].toUpperCase()
          )}
        </span>
        <ChevronDown
          aria-hidden="true"
          className={`ml-auto h-3 w-3 shrink-0 text-white/40 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label="Languages"
          className={`z-50 mt-3 overflow-hidden rounded-xl border border-zinc-200/80 bg-white p-1.5 text-zinc-900 shadow-[0_16px_48px_-12px_rgba(0,0,0,0.25)] ${
            mobile ? "w-full" : "absolute top-full right-0 w-52"
          }`}
        >
          {siteLanguages.map((item) => {
            const selected = item.code === language;
            return (
              <li key={item.code} role="presentation">
                <button
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onClick={() => choose(item.code)}
                  className={`focus-visible:outline-primary flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-left text-xs font-medium transition-colors hover:bg-zinc-100 focus-visible:outline-2 ${
                    selected ? "bg-primary/5 text-primary" : ""
                  }`}
                >
                  <span>
                    <CmsText>{item.label}</CmsText>
                  </span>
                  {selected && (
                    <Check aria-hidden="true" className="h-3.5 w-3.5" />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
