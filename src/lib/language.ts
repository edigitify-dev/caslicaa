/**
 * Single source of truth for the site language.
 *
 * The language can ONLY change through `setSiteLanguage()`, which is called
 * from the navbar language button. Nothing else (browser locale, keyboard
 * events on a focused control, stale observers) is allowed to change it.
 * New visits start in English. Explicit choices last only in the current tab;
 * old localStorage preferences must never override that default.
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
let currentLanguage: SiteLanguageCode = "en";

export function isSiteLanguage(code: unknown): code is SiteLanguageCode {
  return siteLanguages.some((item) => item.code === code);
}

export function getStoredLanguage(): SiteLanguageCode {
  try {
    const saved = window.sessionStorage.getItem(LANGUAGE_STORAGE_KEY);
    return isSiteLanguage(saved) ? saved : "en";
  } catch {
    return currentLanguage;
  }
}

/** Keep the visitor's explicit choice in this tab and notify the site. */
export function setSiteLanguage(code: SiteLanguageCode) {
  if (!isSiteLanguage(code)) return;
  currentLanguage = code;
  try {
    if (code === "en") window.sessionStorage.removeItem(LANGUAGE_STORAGE_KEY);
    else window.sessionStorage.setItem(LANGUAGE_STORAGE_KEY, code);
  } catch {
    // Storage can be blocked (private mode); the choice still applies for this page view.
  }
  try {
    window.localStorage.removeItem(LANGUAGE_STORAGE_KEY);
  } catch {
    // Ignore legacy preferences when persistent storage is blocked.
  }
  window.dispatchEvent(
    new CustomEvent<SiteLanguageCode>(LANGUAGE_EVENT, { detail: code }),
  );
}
