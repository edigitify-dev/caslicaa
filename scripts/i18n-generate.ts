import fs from "node:fs";
import { normalizeTranslationText } from "../src/lib/translation";
import { expandTranslationTerminology } from "../src/lib/translation-terminology";

const languages = ["ar", "es", "fr", "it", "ja", "pt", "ru", "sv", "zh-CN"];
const source: { sources: string[]; pages: Record<string, string[]> } =
  JSON.parse(fs.readFileSync("src/i18n/source-manifest.json", "utf8"));
const glossary: Record<string, Record<string, string>> = JSON.parse(
  fs.readFileSync("src/i18n/glossary.json", "utf8"),
);
const selected = process.argv
  .find((argument) => argument.startsWith("--language="))
  ?.split("=")[1];
const refreshTechnical = process.argv.includes("--refresh-technical");
const refreshBrands = process.argv.includes("--refresh-brands");
const selectedPage = process.argv
  .find((argument) => argument.startsWith("--page="))
  ?.slice("--page=".length);
if (selectedPage && !source.pages[selectedPage])
  throw new Error(`No audited translation sources for page: ${selectedPage}`);
const sourceTexts = selectedPage ? source.pages[selectedPage] : source.sources;
const localizedBrand = /^FBD[-–—\s]?AirMaX{1,2}$/i;
const pending: { code: string; texts: string[] }[] = [];
const dictionaries = new Map<string, Record<string, string>>();
const files = new Map<string, string>();
const brands =
  /Casilica DH Pvt\. Ltd\.|Seibu Giken DST|Seibu Giken|FBD[-–—\s]?AirMaX{1,2}|Casilica|Rajnigandha|DS Group|\b(?:CRD|R80|R98|AHRI|CNC|PVB|DST)\b|\{\{\d+\}\}/gi;
for (const code of languages.filter((code) => !selected || code === selected)) {
  const file = `src/i18n/messages/complete.${code}.json`;
  const dictionary: Record<string, string> = fs.existsSync(file)
    ? JSON.parse(fs.readFileSync(file, "utf8"))
    : {};
  for (const prefix of ["", "home.", "content."]) {
    const existing = JSON.parse(
      fs.readFileSync(`src/i18n/messages/${prefix}${code}.json`, "utf8"),
    );
    for (const [key, value] of Object.entries(existing))
      dictionary[normalizeTranslationText(key)] = value as string;
  }
  for (const [term, translations] of Object.entries(glossary)) {
    dictionary[normalizeTranslationText(term)] = translations[code];
    if (!/\{\{\d+\}\}/.test(term)) {
      dictionary[`${term} | Casilica`] = `${translations[code]} | Casilica`;
      dictionary[`${term} | {{0}}`] = `${translations[code]} | {{0}}`;
    }
  }
  dictionaries.set(code, dictionary);
  files.set(code, file);
  let batch: string[] = [],
    length = 0;
  for (const text of sourceTexts.filter(
    (text) =>
      dictionary[text] === undefined ||
      (refreshTechnical && expandTranslationTerminology(text) !== text) ||
      (refreshBrands && /\bFBD[-–—\s]?AirMaX{1,2}\b/i.test(text)),
  )) {
    if (batch.length && (length + text.length > 4500 || batch.length >= 40)) {
      pending.push({ code, texts: batch });
      batch = [];
      length = 0;
    }
    batch.push(text);
    length += text.length;
  }
  if (batch.length) pending.push({ code, texts: batch });
}
function save(code: string) {
  const dictionary = dictionaries.get(code)!;
  const file = files.get(code)!;
  fs.writeFileSync(
    `${file}.tmp`,
    JSON.stringify(
      Object.fromEntries(
        Object.entries(dictionary).sort(([a], [b]) => a.localeCompare(b)),
      ),
      null,
      2,
    ) + "\n",
  );
  fs.renameSync(`${file}.tmp`, file);
}
async function translate(code: string, texts: string[]): Promise<string[]> {
  const tokens: string[][] = [];
  const body = new URLSearchParams();
  for (const [index, text] of texts.entries()) {
    tokens[index] = [];
    body.append(
      "q",
      expandTranslationTerminology(text).replace(brands, (term) => {
        const id = tokens[index].push(term) - 1;
        return `ZXQTERM${id}QXZ`;
      }),
    );
  }
  for (let attempt = 0; ; attempt++) {
    try {
      // Build-time generation only; the application never depends on this service.
      const response = await fetch(
        `https://translate.googleapis.com/translate_a/t?client=gtx&sl=en&tl=${code}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body,
          signal: AbortSignal.timeout(30000),
        },
      );
      if (!response.ok)
        throw new Error(`Translation request failed: HTTP ${response.status}`);
      const translated: unknown = await response.json();
      if (
        !Array.isArray(translated) ||
        translated.length !== texts.length ||
        translated.some(
          (value, index) =>
            typeof value !== "string" ||
            (!value.trim() && !/^(the|a|an)$/i.test(texts[index])),
        )
      )
        throw new Error(
          `Incomplete translation batch: ${JSON.stringify(translated).slice(0, 180)}`,
        );
      return translated.map((value: string, index: number) => {
        const restored = value.replace(
          /ZXQ\s*TERM\s*(\d+)\s*QXZ/gi,
          (_, id) => {
            const term = tokens[index][Number(id)] ?? "";
            return localizedBrand.test(term)
              ? glossary["FBD-AirMaXX"][code]
              : term;
          },
        );
        if (
          /ZXQ|QXZ/.test(restored) ||
          [...texts[index].matchAll(/\{\{\d+\}\}/g)].some(
            ([slot]) => !restored.includes(slot),
          )
        )
          throw new Error(
            `Translation did not preserve a content placeholder: ${texts[index]} => ${restored}`,
          );
        return restored;
      });
    } catch (error) {
      if (
        texts.length > 1 &&
        error instanceof Error &&
        /Incomplete translation batch|preserve a content placeholder/.test(
          error.message,
        )
      ) {
        const middle = Math.ceil(texts.length / 2);
        return [
          ...(await translate(code, texts.slice(0, middle))),
          ...(await translate(code, texts.slice(middle))),
        ];
      }
      if (attempt === 3) throw error;
      await new Promise((resolve) => setTimeout(resolve, 1000 * 2 ** attempt));
    }
  }
}
async function main() {
  const total = pending.length;
  let complete = 0;
  console.log(
    `Generating ${total} batches across ${dictionaries.size} languages.`,
  );
  const errors: string[] = [];
  await Promise.all(
    Array.from({ length: 3 }, async () => {
      while (pending.length) {
        const batch = pending.shift()!;
        try {
          const translated = await translate(batch.code, batch.texts);
          const dictionary = dictionaries.get(batch.code)!;
          batch.texts.forEach((text, index) => {
            dictionary[text] = translated[index];
          });
          save(batch.code);
          if (++complete % 10 === 0)
            console.log(
              `Translated ${complete}/${total} batches (${batch.code}).`,
            );
        } catch (error) {
          errors.push(
            `${batch.code}: ${batch.texts[0]}: ${error instanceof Error ? error.message : "Failed"}`,
          );
        }
      }
    }),
  );
  // The glossary is authoritative even for refreshed technical abbreviations.
  for (const [code, dictionary] of dictionaries) {
    for (const [term, translations] of Object.entries(glossary))
      dictionary[normalizeTranslationText(term)] = translations[code];
    save(code);
  }
  if (errors.length) throw new Error(errors.join("\n"));
  console.log(`Completed ${complete} batches. All language files saved.`);
}
void main().catch((error) => {
  console.error(
    error instanceof Error ? error.message : "Translation generation failed",
  );
  process.exitCode = 1;
});
