import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import pages from "../src/config/cms/pages.json";
import {
  contentKey,
  type WebsitePage,
  whatsappPhoneContentKey,
} from "../src/lib/cms-shared";
import {
  isSafeContentUrl,
  validatePageValues,
} from "../src/lib/cms-validation";

test("local catalog images exist in public before deployment", () => {
  const publicDirectory = path.resolve("public");
  for (const page of pages as WebsitePage[]) {
    const images = [
      page.image,
      ...page.fields
        .filter((field) => field.kind === "image")
        .map((field) => field.defaultValue),
    ];
    for (const src of new Set(images)) {
      if (!src.startsWith("/") || src.startsWith("//")) continue;
      const pathname = new URL(src, "https://example.com").pathname;
      assert.ok(
        existsSync(path.join(publicDirectory, decodeURIComponent(pathname))),
        `${page.path}: missing image ${src}`,
      );
    }
  }
});

test("the page catalog has unique routes and keys tied to its original content", () => {
  assert.equal(new Set(pages.map((page) => page.id)).size, pages.length);
  assert.equal(new Set(pages.map((page) => page.path)).size, pages.length);
  const originals = new Map<string, string>();
  for (const page of pages as WebsitePage[]) {
    assert.ok(page.fields.length, `${page.title} needs editable content`);
    assert.equal(
      new Set(page.fields.map((field) => field.key)).size,
      page.fields.length,
    );
    for (const field of page.fields) {
      assert.ok(
        [
          contentKey(field.defaultValue, field.kind),
          whatsappPhoneContentKey(),
        ].includes(field.key),
        `${page.id}: ${field.label} must use its content or semantic key`,
      );
      const previous = originals.get(field.key);
      if (previous)
        assert.equal(
          previous,
          field.defaultValue,
          "Content keys must not collide",
        );
      originals.set(field.key, field.defaultValue);
    }
  }
});

test("only known fields and bounded strings can be saved", () => {
  const page = (pages as WebsitePage[]).find((page) => page.id === "home")!;
  const field = page.fields.find((field) => field.kind === "text")!;
  assert.deepEqual(
    validatePageValues(page, { [field.key]: field.defaultValue }),
    {},
  );
  assert.deepEqual(validatePageValues(page, { [field.key]: "Fresh copy" }), {
    [field.key]: "Fresh copy",
  });
  assert.throws(() => validatePageValues(page, { unknown: "copy" }));
  assert.throws(() => validatePageValues(page, { [field.key]: 123 }));
  assert.throws(() =>
    validatePageValues(page, { [field.key]: "x".repeat(20001) }),
  );
  assert.throws(() => validatePageValues(page, null));
  assert.throws(() => validatePageValues(page, []));
});

test("statistic numbers, suffixes and card details are available to the editor", () => {
  const expected: Record<string, string[]> = {
    about: ["12", "40", "2", "100", "+", "%", "Years", "Plants", "In-house"],
    home: ["12", "40", "+", "View All Products"],
    sustainability: ["7", "4", "0", "%"],
    innovation: ["All", "Up to 35% reduction in reactivation energy input"],
    products: [
      "All products",
      "Refrigerant Dehumidifiers",
      "VOC Abatement & Recovery",
    ],
    contact: ["Request a Quote", "Technical / Engineering Question"],
    shared: ["©"],
  };
  for (const [id, values] of Object.entries(expected)) {
    const page = (pages as WebsitePage[]).find((entry) => entry.id === id)!;
    for (const value of values) {
      const key = contentKey(value);
      assert.ok(
        page.fields.some((field) => field.key === key),
        `${id}: ${value}`,
      );
      assert.deepEqual(validatePageValues(page, { [key]: "Updated copy" }), {
        [key]: "Updated copy",
      });
    }
  }
});

test("image and link fields reject executable and external protocol-relative URLs", () => {
  for (const url of [
    "javascript:alert(1)",
    "data:text/html,evil",
    "//example.com",
    "/\\example.com",
    "https://user:pass@example.com",
    "https:\n//example.com",
  ])
    assert.equal(isSafeContentUrl(url), false, url);
  for (const url of [
    "/contact",
    "/products/1 (1).png",
    "https://example.com/photo.webp",
    "#about",
    "mailto:hello@example.com",
    "tel:+911234567890",
  ])
    assert.equal(isSafeContentUrl(url), true, url);
  assert.equal(isSafeContentUrl("mailto:hello@example.com", true), false);
  const page = (pages as WebsitePage[]).find((page) => page.id === "home")!;
  const field = page.fields.find((field) => field.kind === "link")!;
  assert.throws(() =>
    validatePageValues(page, { [field.key]: "javascript:alert(1)" }),
  );
});
