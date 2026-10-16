/**
 * Single source of truth for the site language.
 *
 * The language can ONLY change through `setSiteLanguage()`, which is called
 * from the navbar language button. Nothing else (browser locale, keyboard
 * events on a focused control, stale observers) is allowed to change it.
 */
export const siteLanguages = [
  { code: "en", label: "English" },
  { code: "zh-CN", label: "中文 (Chinese)" },
  { code: "ru", label: "Русский (Russian)" },
  { code: "ar", label: "العربية (Arabic)" },
  { code: "es", label: "Español (Spanish)" },
  { code: "ja", label: "日本語 (Japanese)" },
  { code: "it", label: "Italiano (Italian)" },
  { code: "sv", label: "Svenska (Swedish)" },
  { code: "fr", label: "Français (French)" },
  { code: "pt", label: "Português (Portuguese)" },
] as const;

export type SiteLanguageCode = (typeof siteLanguages)[number]["code"];

export const LANGUAGE_STORAGE_KEY = "casilica-language";
export const LANGUAGE_EVENT = "casilica:language-change";

export function isSiteLanguage(code: unknown): code is SiteLanguageCode {
  return siteLanguages.some((item) => item.code === code);
}

export function getStoredLanguage(): SiteLanguageCode {
  try {
    const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return isSiteLanguage(saved) ? saved : "en";
  } catch {
    return "en";
  }
}

/** Persist the visitor's explicit choice and notify the translator + switchers. */
export function setSiteLanguage(code: SiteLanguageCode) {
  if (!isSiteLanguage(code)) return;
  try {
    if (code === "en") window.localStorage.removeItem(LANGUAGE_STORAGE_KEY);
    else window.localStorage.setItem(LANGUAGE_STORAGE_KEY, code);
  } catch {
    // Storage can be blocked (private mode); the choice still applies for this page view.
  }
  window.dispatchEvent(new CustomEvent<SiteLanguageCode>(LANGUAGE_EVENT, { detail: code }));
}
