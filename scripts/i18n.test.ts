import assert from "node:assert/strict";
import fs from "node:fs";
import { test } from "node:test";
import {
  createTranslationLookup,
  isTranslatableText,
  normalizeTranslationText,
  type TranslationDictionary,
} from "../src/lib/translation";
import { siteLanguages } from "../src/lib/language";
import glossary from "../src/i18n/glossary.json";
import manifest from "../src/i18n/source-manifest.json";

test("matching normalizes line breaks, non-breaking spaces, and curly quotes", () => {
  const dictionary = createTranslationLookup({
    "We're building a ": "Nous construisons un",
    "Request a Quote": "Demander un devis",
  });
  assert.equal(
    dictionary.translate("\nRequest\u00a0a\n Quote  "),
    "\nDemander un devis  ",
  );
  assert.equal(
    dictionary.translate("We’re building a "),
    "Nous construisons un ",
  );
});

test("dynamic labels translate variable values without changing numbers or addresses", () => {
  const dictionary = createTranslationLookup({
    "Resend in {{0}}s": "Renvoyer dans {{0}}s",
    "Enquire about {{0}}": "Demander des informations sur {{0}}",
    "Desiccant Rotor": "Roue dessiccante",
    "Enter a valid {{0}}.": "Saisissez une {{0}} valide.",
    Company: "entreprise",
  });
  assert.equal(dictionary.translate("Resend in 37s"), "Renvoyer dans 37s");
  assert.equal(
    dictionary.translate("Enter a valid company."),
    "Saisissez une entreprise valide.",
  );
  assert.equal(
    dictionary.translate("Enquire about Desiccant Rotor"),
    "Demander des informations sur Roue dessiccante",
  );
  assert.equal(
    dictionary.translate("customer@example.com"),
    "customer@example.com",
  );
});

test("measurements, links, filenames, model identifiers, and the brand stay intact", () => {
  for (const text of [
    "-40°C",
    "100%",
    "1,250 m³",
    "/products/desiccant-rotor",
    "https://casilica.com",
    "sales@casilica.com",
    "Casilica",
    "R80",
    "product-catalogue.pdf",
  ])
    assert.equal(isTranslatableText(text), false, text);
  assert.equal(isTranslatableText("Relative Humidity"), true);
});

test("the audited inventory includes every public route category", () => {
  for (const route of [
    "/",
    "/about",
    "/products",
    "/industries",
    "/innovation",
    "/sustainability",
    "/csr",
    "/gallery",
    "/contact",
    "/careers",
    "/blog",
    "/case-studies",
    "/tools",
  ])
    assert.ok(
      manifest.pages[route as keyof typeof manifest.pages]?.length,
      route,
    );
  assert.ok(Object.keys(manifest.pages).length >= 118);
});

for (const language of siteLanguages.filter(
  (language) => language.code !== "en",
)) {
  test(`${language.code}: every source and audited page string has a translation`, () => {
    const dictionary: TranslationDictionary = JSON.parse(
      fs.readFileSync(
        `src/i18n/messages/complete.${language.code}.json`,
        "utf8",
      ),
    );
    const lookup = createTranslationLookup(dictionary);
    const missing = manifest.sources.filter(
      (source) =>
        isTranslatableText(source) && lookup.resolve(source) === undefined,
    );
    assert.deepEqual(
      missing,
      [],
      `${language.code}: missing ${missing.length} source entries`,
    );
    for (const [route, texts] of Object.entries(manifest.pages))
      for (const text of texts)
        assert.ok(
          lookup.resolve(text) !== undefined,
          `${language.code} ${route}: ${text}`,
        );
    for (const [source, target] of Object.entries(dictionary)) {
      assert.ok(target.trim() || /^(the|a|an)$/i.test(source), source);
      assert.ok(
        !/ZXQTERM|QXZ/.test(target),
        `${language.code}: unresolved provider token`,
      );
      for (const [slot] of source.matchAll(/\{\{\d+\}\}/g))
        assert.ok(
          target.includes(slot),
          `${language.code}: lost ${slot} in ${source}`,
        );
    }
    for (const [term, translations] of Object.entries(glossary))
      assert.equal(
        dictionary[normalizeTranslationText(term)],
        translations[language.code as keyof typeof translations],
        term,
      );
  });
}
