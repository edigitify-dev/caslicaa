import assert from "node:assert/strict";
import test from "node:test";
import {
  initialProducts,
  parseProductsRecord,
  productSlug,
  toCatalogProducts,
} from "../src/lib/products-shared";

const product = {
  ...initialProducts.items[0],
  id: "test-product",
  slug: "test-product",
};

test("all existing product details and local filenames remain valid", () => {
  const record = parseProductsRecord(initialProducts);
  assert.equal(record.items.length, initialProducts.items.length);
  assert.deepEqual(
    record.items[0].specifications,
    initialProducts.items[0].specifications,
  );
  assert.deepEqual(record.items[0].gallery, initialProducts.items[0].gallery);
});

test("an empty saved catalog stays empty", () => {
  assert.deepEqual(parseProductsRecord({ items: [], revision: 4 }), {
    items: [],
    revision: 4,
  });
});

test("product SEO overrides survive a storage round trip and can be cleared", () => {
  const record = parseProductsRecord({
    revision: 4,
    items: [
      {
        ...product,
        seoTitle: " Custom search title ",
        seoDescription: " Custom search summary. ",
      },
    ],
  });
  const restored = parseProductsRecord(JSON.parse(JSON.stringify(record)));
  assert.equal(restored.items[0].seoTitle, "Custom search title");
  assert.equal(restored.items[0].seoDescription, "Custom search summary.");
  const cleared = parseProductsRecord({
    ...restored,
    items: [{ ...restored.items[0], seoTitle: " ", seoDescription: "" }],
  });
  assert.equal(cleared.items[0].seoTitle, "");
  assert.equal(cleared.items[0].seoDescription, "");
  const legacy = parseProductsRecord({ revision: 0, items: [product] });
  assert.equal(legacy.items[0].seoTitle, "");
  assert.equal(legacy.items[0].seoDescription, "");
});

test("invalid SEO fields are rejected before saving products", () => {
  for (const fields of [
    { seoTitle: "x".repeat(251) },
    { seoDescription: "x".repeat(501) },
    { seoTitle: {} },
    { seoDescription: ["summary"] },
  ]) {
    assert.throws(() =>
      parseProductsRecord({ revision: 0, items: [{ ...product, ...fields }] }),
    );
  }
});

test("catalog links use explicit slugs even after renaming products", () => {
  const renamed = { ...product, title: "A completely different title" };
  assert.equal(toCatalogProducts([renamed])[0].slug, "test-product");
  assert.equal(toCatalogProducts([renamed])[0].image, renamed.mainImage);
  assert.equal(productSlug(" New Test Product! "), "new-test-product");
});

test("validates required fields, duplicate slugs and revisions", () => {
  for (const item of [
    { ...product, title: " " },
    { ...product, description: "" },
    { ...product, category: "" },
    { ...product, slug: "Bad URL" },
    { ...product, mainImage: "" },
  ]) {
    assert.throws(() => parseProductsRecord({ revision: 0, items: [item] }));
  }
  assert.throws(() =>
    parseProductsRecord({
      revision: 0,
      items: [product, { ...product, id: "different-id" }],
    }),
  );
  for (const revision of [-1, 1.5, "1", null])
    assert.throws(() => parseProductsRecord({ revision, items: [] }));
});

test("supports HTTPS uploads and optional product sections", () => {
  const parsed = parseProductsRecord({
    revision: 0,
    items: [
      {
        ...product,
        mainImage: "https://images.example.com/product.webp",
        gallery: [],
        features: [],
        applications: [],
        specifications: [],
      },
    ],
  });
  assert.equal(parsed.items[0].gallery.length, 0);
  assert.equal(
    parsed.items[0].mainImage,
    "https://images.example.com/product.webp",
  );
});

test("rejects unsafe images and external application links", () => {
  for (const mainImage of [
    "//example.com/image.png",
    "javascript:alert(1)",
    "http://example.com/image.png",
    "/\\example.com/image.png",
  ]) {
    assert.throws(() =>
      parseProductsRecord({ revision: 0, items: [{ ...product, mainImage }] }),
    );
  }
  assert.throws(() =>
    parseProductsRecord({
      revision: 0,
      items: [
        {
          ...product,
          applications: [
            {
              title: "Bad link",
              href: "https://outside.example.com",
              image: "/test.png",
            },
          ],
        },
      ],
    }),
  );
  assert.throws(() =>
    parseProductsRecord({
      revision: 0,
      items: [
        { ...product, specifications: [{ label: "Airflow", value: "" }] },
      ],
    }),
  );
});
