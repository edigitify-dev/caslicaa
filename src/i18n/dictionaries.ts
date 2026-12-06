import type { SiteLanguageCode } from "@/lib/language";
import type { TranslationDictionary } from "@/lib/translation";

// Only download the visitor's selected language.
const loaders = {
  ar: () => import("./messages/complete.ar.json"),
  es: () => import("./messages/complete.es.json"),
  fr: () => import("./messages/complete.fr.json"),
  it: () => import("./messages/complete.it.json"),
  ja: () => import("./messages/complete.ja.json"),
  pt: () => import("./messages/complete.pt.json"),
  ru: () => import("./messages/complete.ru.json"),
  sv: () => import("./messages/complete.sv.json"),
  "zh-CN": () => import("./messages/complete.zh-CN.json"),
};
const loaded = new Map<string, Promise<TranslationDictionary>>();
export function loadTranslationDictionary(
  code: Exclude<SiteLanguageCode, "en">,
) {
  let promise = loaded.get(code);
  if (!promise) {
    promise = loaders[code]()
      .then((module) => module.default)
      .catch((error) => {
        loaded.delete(code);
        throw error;
      });
    loaded.set(code, promise);
  }
  return promise;
}
