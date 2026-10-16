"use client";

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
  const language = useSyncExternalStore<SiteLanguageCode>(subscribe, getStoredLanguage, () => "en");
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

  const current = siteLanguages.find((item) => item.code === language) ?? siteLanguages[0];

  function choose(code: SiteLanguageCode) {
    setOpen(false);
    if (code !== language) setSiteLanguage(code);
  }

  return (
    <div
      ref={rootRef}
      translate="no"
      className={`relative text-xs font-bold text-white ${mobile ? "w-full" : "shrink-0"}`}
    >
      <button
        type="button"
        aria-label="Choose language"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className={`flex cursor-pointer items-center gap-2 rounded-md px-2 py-2 transition-colors hover:bg-white/10 ${mobile ? "w-full" : ""}`}
      >
        <Globe2 aria-hidden="true" className="h-4 w-4 shrink-0" />
        <span className="max-w-32 truncate">{current.label}</span>
        <ChevronDown
          aria-hidden="true"
          className={`ml-auto h-3.5 w-3.5 shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label="Languages"
          className={`z-50 mt-1 overflow-hidden rounded-md bg-white py-1 text-zinc-900 shadow-xl ${
            mobile ? "w-full" : "absolute right-0 top-full w-52"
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
                  className={`flex w-full cursor-pointer items-center justify-between gap-2 px-3 py-2 text-left text-xs font-semibold hover:bg-zinc-100 ${
                    selected ? "text-primary" : ""
                  }`}
                >
                  <span>{item.label}</span>
                  {selected && <Check aria-hidden="true" className="h-3.5 w-3.5" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
