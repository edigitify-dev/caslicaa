import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import pages from "../src/config/cms/pages.json";
import { resolveAssetUrl } from "../src/lib/asset-urls";
import {
  contentKey,
  type WebsitePage,
  whatsappPhoneContentKey,
  productImageContentKey,
  productTextContentKey,
} from "../src/lib/cms-shared";
import { detailedProducts } from "../src/config/products";
import {
  buildWebsitePageDefinitions,
  withProductFields,
  withCollectionFields,
} from "../src/lib/cms-catalog";
import {
  isSafeContentUrl,
  validatePageValues,
} from "../src/lib/cms-validation";

test("catalog images exist locally or resolve to a published asset", () => {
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
      const resolved = resolveAssetUrl(src);
      if (resolved.startsWith("https://")) continue;
      assert.ok(
        existsSync(
          path.join(
            publicDirectory,
            decodeURIComponent(
              new URL(resolved, "https://example.com").pathname,
            ),
          ),
        ),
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
          ...detailedProducts.flatMap((product) => [
            productImageContentKey(product.slug),
            productTextContentKey(product.slug, "heading"),
            productTextContentKey(product.slug, "paragraph"),
          ]),
        ].includes(field.key),
        `${page.id}: ${field.label} must use its content or semantic key`,
      );
      const previous = originals.get(field.key);
      if (previous && field.key === contentKey(field.defaultValue, field.kind))
        assert.equal(
          previous,
          field.defaultValue,
          "Content keys must not collide",
        );
      originals.set(field.key, field.defaultValue);
    }
  }
});

test("database product changes and new URLs remain editable without rebuilding the manifest", () => {
  const product = {
    ...detailedProducts[0],
    slug: "new-audit-product",
    title: "New database product",
    category: "Custom systems",
    description: "Copy saved from the product editor",
    mainImage: "https://example.com/new-product.webp",
  };
  const definitions = buildWebsitePageDefinitions(pages as WebsitePage[], [
    product,
  ]);
  for (const id of [
    "home",
    "about",
    "products",
    "shared",
    "products-new-audit-product",
  ]) {
    const page = definitions.find((page) => page.id === id)!;
    assert.ok(page, `${id} must exist`);
    for (const [value, kind] of [
      [product.title, "text"],
      [product.description, "text"],
      [product.category, "text"],
      [product.mainImage, "image"],
      [`/products/${product.slug}`, "link"],
    ] as const) {
      if (id === "home" && kind === "image") {
        assert.ok(
          !page.fields.some((field) => field.key === contentKey(value, kind)),
        );
        continue;
      }
      assert.deepEqual(
        validatePageValues(page, {
          [contentKey(value, kind)]:
            kind === "text" ? "Updated" : "/replacement",
        }),
        {
          [contentKey(value, kind)]:
            kind === "text" ? "Updated" : "/replacement",
        },
      );
    }
    assert.equal(
      new Set(page.fields.map((field) => field.key)).size,
      page.fields.length,
    );
  }
  assert.ok(
    !definitions.some(
      (page) => page.path === `/products/${detailedProducts[0].slug}`,
    ),
  );
  assert.deepEqual(
    withProductFields(
      (pages as WebsitePage[]).find((page) => page.id === "contact")!,
      [product],
    ).fields,
    pages.find((page) => page.id === "contact")!.fields,
  );
});

test("homepage product image fields are managed only by the product editor", () => {
  const home = (pages as WebsitePage[]).find((page) => page.id === "home")!;
  const updated = withProductFields(home, detailedProducts);
  for (const product of detailedProducts) {
    assert.ok(
      !updated.fields.some(
        (field) => field.key === productImageContentKey(product.slug),
      ),
    );
    assert.ok(
      updated.fields.some(
        (field) => field.key === productTextContentKey(product.slug, "heading"),
      ),
    );
  }
  assert.ok(
    !updated.fields.some(
      (field) => field.group === "Products" && field.kind === "image",
    ),
  );
});

test("relative component imports and contact destinations are included in the editor", () => {
  for (const [id, value, kind] of [
    ["products-desiccant-dehumidifiers", "Real-time Monitoring", "text"],
    ["products-desiccant-dehumidifiers", "Better air.", "text"],
    ["applications-condensation-prevention", "Built around you.", "text"],
    ["contact", "mailto:sales@casilica.com", "link"],
    ["contact", "tel:+917982745520", "link"],
  ] as const) {
    assert.ok(
      pages
        .find((page) => page.id === id)!
        .fields.some((field) => field.key === contentKey(value, kind)),
      `${id}: ${value}`,
    );
  }
});

test("current collection records and shortened homepage titles remain editable", () => {
  const item = {
    slug: "new-installation",
    title: "New installation: engineering details",
    summary: "Fresh database copy",
    image: "https://example.com/installation.webp",
  };
  const page = withCollectionFields(
    (pages as WebsitePage[]).find((page) => page.id === "home")!,
    [item],
    "/case-studies",
  );
  for (const [value, kind] of [
    ["New installation", "text"],
    [item.title, "text"],
    [item.summary, "text"],
    [item.image, "image"],
    ["/case-studies/new-installation", "link"],
  ] as const) {
    assert.ok(
      page.fields.some((field) => field.key === contentKey(value, kind)),
      value,
    );
  }
  assert.ok(!page.fields.some((field) => field.defaultValue === item.slug));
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
      ...new Set(detailedProducts.map((product) => product.category)),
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
