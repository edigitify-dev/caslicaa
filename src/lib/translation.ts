export type TranslationDictionary = Record<string, string>;

export function normalizeTranslationText(text: string) {
  return text
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201c\u201d]/g, '"')
    .replace(/\s+/g, " ")
    .trim();
}

/** Keep addresses, links, identifiers, and numeric measurements out of translation. */
export function isTranslatableText(text: string) {
  const value = normalizeTranslationText(text);
  const hasLocalizedUnit = /(?:^|[^a-z])(?:CFM|RH)\b|deg\s*C\b/i.test(value);
  return (
    // Labels such as R&D and Q&A have letters separated by punctuation.
    /[a-zA-Z].*[a-zA-Z]/.test(value) &&
    !/^(?:\[data-cms-key\]|@keyframes|@media)/.test(value) &&
    !/^(?:https?:|mailto:|tel:|\/|#|[\w.+-]+@)/i.test(value) &&
    !/^[\w.+-]+@[^\s]+$/.test(value) &&
    !/^(?:Casilica|CRD|R80|R98|AHRI|DST|PDF|CNC)$/i.test(value) &&
    (!/^[\d\s.,+−–×/%°()\-]+(?:[a-zA-Z³²]+)?$/.test(value) ||
      hasLocalizedUnit) &&
    !/^[\w.() -]+\.(?:pdf|docx?|png|jpe?g|webp|mp4)$/i.test(value)
  );
}

type Template = {
  match: RegExp;
  target: string;
  slots: number[];
};

const escapeRegex = (value: string) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Uppercase also matches source names containing a dotless i or sharp s.
const caseInsensitiveKey = (value: string) =>
  value.toUpperCase().normalize("NFC");

export function createTranslationLookup(input: TranslationDictionary) {
  const dictionary = new Map<string, string>();
  const caseInsensitiveDictionary = new Map<string, string>();
  const templates: Template[] = [];
  for (const [source, target] of Object.entries(input)) {
    const key = normalizeTranslationText(source);
    if (key && typeof target === "string") {
      dictionary.set(key, target);
      caseInsensitiveDictionary.set(caseInsensitiveKey(key), target);
    }
  }
  // Longer, more specific sentences win over generic labels such as "View {{0}}".
  for (const [source, target] of [...dictionary].sort(
    (a, b) => b[0].length - a[0].length,
  )) {
    if (!/\{\{\d+\}\}/.test(source)) continue;
    const slots: number[] = [];
    const parts = source.split(/(\{\{\d+\}\})/g);
    if (
      parts
        .filter((part) => !/^\{\{\d+\}\}$/.test(part))
        .join("")
        .replace(/[^a-z]/gi, "").length < 3
    )
      continue;
    const pattern = parts
      .map((part) => {
        const slot = part.match(/^\{\{(\d+)\}\}$/);
        if (!slot) return escapeRegex(part);
        slots.push(Number(slot[1]));
        return "(.+?)";
      })
      .join("");
    templates.push({ match: new RegExp(`^${pattern}$`, "i"), target, slots });
  }

  function resolve(source: string): string | undefined {
    const key = normalizeTranslationText(source);
    // Preserve explicit wording for an exact key, then accept CMS/style casing
    // variants such as "ABOUT US" for the existing "About Us" translation.
    const direct =
      dictionary.get(key) ??
      caseInsensitiveDictionary.get(caseInsensitiveKey(key));
    if (direct !== undefined) return direct;
    // Abbreviations may be rendered as a separate parenthesized text node.
    const wrapped = key.match(/^\(([^()]+)\)$|^（([^（）]+)）$/);
    if (wrapped) {
      const inner = (wrapped[1] ?? wrapped[2]).trim();
      const target =
        dictionary.get(inner) ??
        caseInsensitiveDictionary.get(caseInsensitiveKey(inner));
      if (target !== undefined) return `${key[0]}${target}${key.at(-1)}`;
    }
    for (const template of templates) {
      const match = key.match(template.match);
      if (!match) continue;
      const values = new Map(
        template.slots.map((slot, index) => [slot, match[index + 1]]),
      );
      return template.target.replace(/\{\{(\d+)\}\}/g, (token, slot) => {
        const value = values.get(Number(slot));
        return value === undefined
          ? token
          : (dictionary.get(normalizeTranslationText(value)) ??
              caseInsensitiveDictionary.get(
                caseInsensitiveKey(normalizeTranslationText(value)),
              ) ??
              value);
      });
    }
    return undefined;
  }

  return {
    resolve,
    translate(source: string) {
      if (!isTranslatableText(source)) return source;
      const target = resolve(source);
      if (target === undefined) return source;
      return `${source.match(/^\s*/)?.[0] ?? ""}${target.trim()}${source.match(/\s*$/)?.[0] ?? ""}`;
    },
  };
}
