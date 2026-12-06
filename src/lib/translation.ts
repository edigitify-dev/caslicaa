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
  return (
    /[a-zA-Z]{2}/.test(value) &&
    !/^(?:\[data-cms-key\]|@keyframes|@media)/.test(value) &&
    !/^(?:https?:|mailto:|tel:|\/|#|[\w.+-]+@)/i.test(value) &&
    !/^[\w.+-]+@[^\s]+$/.test(value) &&
    !/^(?:Casilica|CRD|R80|R98|AHU|AHRI|HVAC|RH|HEPA|MOF|DST|PDF|NCR|CNC|VOC|FBD-AirMaXX)$/i.test(
      value,
    ) &&
    !/^[\d\s.,+−–×/%°()\-]+(?:[a-zA-Z³²]+)?$/.test(value) &&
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

export function createTranslationLookup(input: TranslationDictionary) {
  const dictionary = new Map<string, string>();
  const caseInsensitiveValues = new Map<string, string>();
  const templates: Template[] = [];
  for (const [source, target] of Object.entries(input)) {
    const key = normalizeTranslationText(source);
    if (key && typeof target === "string") {
      dictionary.set(key, target);
      caseInsensitiveValues.set(key.toLowerCase(), target);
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
    templates.push({ match: new RegExp(`^${pattern}$`), target, slots });
  }

  function resolve(source: string): string | undefined {
    const key = normalizeTranslationText(source);
    const exact = dictionary.get(key);
    if (exact !== undefined) return exact;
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
              caseInsensitiveValues.get(
                normalizeTranslationText(value).toLowerCase(),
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
