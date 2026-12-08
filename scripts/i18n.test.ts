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
import { expandTranslationTerminology } from "../src/lib/translation-terminology";
import { innovations } from "../src/config/innovations";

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

test("uppercase and mixed-case copy uses existing translations, preserving exact keys", () => {
  const dictionary = createTranslationLookup({
    "About Us": "À propos de nous",
    Name: "Nom",
    NAME: "NOM",
    "Resend in {{0}}s": "Renvoyer dans {{0}}s",
    "Enquire about {{0}}": "Demander des informations sur {{0}}",
    "Desiccant Rotor": "Roue dessiccante",
    The: "",
    "Büşra Salkım": "Büşra Salkım",
  });
  assert.equal(dictionary.translate("ABOUT US"), "À propos de nous");
  assert.equal(dictionary.translate("aBoUt Us"), "À propos de nous");
  assert.equal(dictionary.translate("  ABOUT\nUS  "), "  À propos de nous  ");
  assert.equal(dictionary.translate("Name"), "Nom");
  assert.equal(dictionary.translate("NAME"), "NOM");
  assert.equal(dictionary.translate("RESEND IN 37S"), "Renvoyer dans 37s");
  assert.equal(
    dictionary.translate("ENQUIRE ABOUT DESICCANT ROTOR"),
    "Demander des informations sur Roue dessiccante",
  );
  assert.equal(dictionary.translate("THE"), "");
  assert.equal(dictionary.translate("BÜŞRA SALKIM"), "Büşra Salkım");
  assert.equal(dictionary.translate("HVAC"), "HVAC");
  assert.equal(
    dictionary.translate("UNKNOWN NEW CONTENT"),
    "UNKNOWN NEW CONTENT",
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

test("abbreviated labels with punctuation and regional names remain translatable", () => {
  const lookup = createTranslationLookup({
    "R&D": "البحث والتطوير",
    "Q&A": "أسئلة وأجوبة",
    "U.S.": "الولايات المتحدة",
    NCR: "منطقة العاصمة الوطنية",
  });
  for (const source of ["R&D", "Q&A", "U.S.", "NCR"]) {
    assert.equal(isTranslatableText(source), true, source);
    assert.notEqual(lookup.translate(source), source, source);
    assert.equal(
      lookup.translate(source.toLowerCase()),
      lookup.resolve(source),
    );
  }
});

test("parenthesized technical abbreviations translate with either punctuation style", () => {
  const lookup = createTranslationLookup({ MOF: "金属有机框架" });
  assert.equal(lookup.translate("MOF"), "金属有机框架");
  assert.equal(lookup.translate("(MOF)"), "(金属有机框架)");
  assert.equal(lookup.translate(" （MOF） "), " （金属有机框架） ");
  assert.equal(lookup.translate("（mof）"), "（金属有机框架）");
  assert.equal(lookup.translate("(R80)"), "(R80)");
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

test("product terminology expands without changing brands, model codes, numbers, or unit scales", () => {
  assert.equal(
    expandTranslationTerminology("FBD-AirMaXX – AHU for Process Drying"),
    "FBD-AirMaXX – air handling unit for Process Drying",
  );
  assert.equal(
    expandTranslationTerminology("Air Handling Units (AHU)"),
    "Air Handling Units",
  );
  assert.equal(
    expandTranslationTerminology("800 CFM to 8500 CFM Once Through"),
    "800 cubic feet per minute to 8500 cubic feet per minute Once Through",
  );
  assert.equal(
    expandTranslationTerminology(
      "Temperature Range 42-85degC, Lowest Dew Point upto +8degC.",
    ),
    "Temperature Range 42-85°C, Lowest Dew Point upto +8°C.",
  );
  assert.equal(
    expandTranslationTerminology("CAHU-100, CRD, R80, R98, EU13 HEPA, AHRI"),
    "CAHU-100, CRD, R80, R98, EU13 high-efficiency particulate air filter, AHRI",
  );
  assert.equal(isTranslatableText("AHU"), true);
  assert.equal(isTranslatableText("500 CFM"), true);
  assert.equal(isTranslatableText("500CFM"), true);
  assert.equal(isTranslatableText("42–85degC"), true);
  assert.equal(
    expandTranslationTerminology("R&D facilities in Delhi NCR"),
    "research and development facilities in Delhi National Capital Region",
  );
  assert.equal(
    expandTranslationTerminology("R80 Metal-Organic Framework (MOF) Rotor"),
    "R80 Metal-Organic Framework Rotor",
  );
  assert.equal(
    expandTranslationTerminology(
      "Metal-Organic Frameworks (MOF), PID, COP, EC, IT",
    ),
    "Metal-Organic Frameworks, proportional-integral-derivative, coefficient of performance, electronically commutated, information technology",
  );
  assert.equal(
    expandTranslationTerminology("Fluid Bed Dryers (FBD), Pharma FBD"),
    "Fluid Bed Dryers, Pharma fluid bed dryer",
  );
  assert.equal(isTranslatableText("MOF"), true);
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
        // Generic templates can translate only an opening word and leave the
        // rest in English. Recorded copy needs its own complete translation.
        isTranslatableText(source) &&
        !Object.hasOwn(dictionary, normalizeTranslationText(source)),
    );
    assert.deepEqual(
      missing,
      [],
      `${language.code}: missing ${missing.length} source entries`,
    );
    for (const [route, texts] of Object.entries(manifest.pages))
      for (const text of texts)
        assert.ok(
          Object.hasOwn(dictionary, normalizeTranslationText(text)),
          `${language.code} ${route}: ${text}`,
        );
    for (const source of manifest.sources) {
      if (!isTranslatableText(source)) continue;
      for (const variant of [source.toUpperCase(), source.toLowerCase()])
        assert.ok(
          lookup.resolve(variant) !== undefined,
          `${language.code}: missing case variant ${variant}`,
        );
    }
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
    assert.equal(
      lookup.translate("AHU"),
      glossary.AHU[language.code as keyof typeof glossary.AHU],
    );
    for (const label of ["R&D", "NCR", "Delhi NCR", "Delhi NCR, India"]) {
      const target = lookup.translate(label);
      assert.notEqual(target, label, `${language.code}: untranslated ${label}`);
      assert.ok(!/\bNCR\b/.test(target), `${language.code}: ${target}`);
    }
    for (const term of ["MOF", "PID", "COP", "FBD", "EC", "IT"] as const)
      assert.equal(lookup.translate(term), glossary[term][language.code]);
    const innovationCopy = [
      ...manifest.pages["/innovation"],
      ...innovations.flatMap(({ title, description, stat, technicalNote }) =>
        [title, description, stat, technicalNote].filter(
          (text): text is string => typeof text === "string",
        ),
      ),
    ];
    for (const text of innovationCopy) {
      const translated = lookup.translate(text);
      assert.ok(
        !/\b(?:MOFs?|PID|COP|EC|IT)\b|\bFBD\b(?![-–—]?AirMaX)/.test(translated),
        `${language.code}: untranslated innovation terminology: ${text} => ${translated}`,
      );
      for (const [model] of text.matchAll(/\bR(?:80|98)\b/g))
        assert.ok(
          translated.includes(model),
          `${language.code}: lost ${model}`,
        );
    }
    assert.equal(
      lookup.translate("12345 CFM"),
      `12345 ${glossary.CFM[language.code as keyof typeof glossary.CFM]}`,
    );
    assert.equal(
      lookup.translate("12345CFM"),
      `12345 ${glossary.CFM[language.code as keyof typeof glossary.CFM]}`,
    );
    assert.equal(lookup.translate("42–85degC"), "42–85°C");
    assert.equal(
      lookup.translate("FBD-AirMaXX"),
      glossary["FBD-AirMaXX"][
        language.code as keyof (typeof glossary)["FBD-AirMaXX"]
      ],
    );
    const productTitle = lookup.translate(
      "FBD-AirMaXX – AHU for Process Drying",
    );
    assert.ok(
      productTitle.includes(
        glossary["FBD-AirMaXX"][
          language.code as keyof (typeof glossary)["FBD-AirMaXX"]
        ],
      ),
      "Product title must use the localized display name",
    );
    assert.ok(
      !/FBD-AirMaXX/i.test(productTitle),
      "English product display name must be localized",
    );
    assert.ok(
      !/\bAHUs?\b/.test(productTitle),
      `${language.code}: untranslated AHU in product heading`,
    );
    const airflow = lookup.translate("800 CFM to 8500 CFM Once Through");
    const airflowValues = [...airflow.matchAll(/\d[\d.,\s]*/g)].map(
      ([number]) => number.replace(/\D/g, ""),
    );
    assert.deepEqual(airflowValues, ["800", "8500"], airflow);
    assert.ok(
      !/\bCFM\b/.test(airflow),
      `${language.code}: untranslated airflow unit`,
    );
    const temperature = lookup.translate(
      "Temperature Range 42-85degC, Lowest Dew Point upto +8degC.",
    );
    assert.ok(
      !/degC/.test(temperature),
      `${language.code}: temperature notation was not normalized`,
    );
  });
}
