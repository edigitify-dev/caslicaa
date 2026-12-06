"use client";

import { useEffect } from "react";
import {
  LANGUAGE_EVENT,
  getStoredLanguage,
  isSiteLanguage,
} from "@/lib/language";
import { createSiteTranslator } from "@/lib/translation-dom";
import { loadTranslationDictionary } from "@/i18n/dictionaries";

declare global {
  interface Window {
    setSiteTranslation?: (language: string) => Promise<void>;
  }
}

export function SiteTranslator() {
  useEffect(() => {
    // Save original source text when editing CMS content, never translated copy.
    if (
      window.parent !== window &&
      new URLSearchParams(window.location.search).has("cms-preview")
    )
      return;
    const translator = createSiteTranslator(document);
    let version = 0;
    let destroyed = false;
    const apply = async (language: string) => {
      const current = ++version;
      const code = isSiteLanguage(language) ? language : "en";
      const dictionary =
        code === "en" ? {} : await loadTranslationDictionary(code);
      if (!destroyed && current === version)
        translator.setLanguage(code, dictionary);
    };
    function request(language: string) {
      void apply(language).catch((error) =>
        console.error(
          "[Translation] Could not load the selected language",
          error instanceof Error ? error.message : "Unknown error",
        ),
      );
    }
    window.setSiteTranslation = apply;
    request(getStoredLanguage());
    const onLanguageChange = (event: Event) => {
      const code = (event as CustomEvent<string>).detail;
      request(isSiteLanguage(code) ? code : getStoredLanguage());
    };
    const onStorage = (event: StorageEvent) => {
      if (event.key === null || event.key === "casilica-language")
        request(getStoredLanguage());
    };
    window.addEventListener(LANGUAGE_EVENT, onLanguageChange);
    window.addEventListener("storage", onStorage);
    return () => {
      destroyed = true;
      version++;
      window.removeEventListener(LANGUAGE_EVENT, onLanguageChange);
      window.removeEventListener("storage", onStorage);
      translator.destroy();
      if (window.setSiteTranslation === apply) delete window.setSiteTranslation;
    };
  }, []);
  return null;
}
