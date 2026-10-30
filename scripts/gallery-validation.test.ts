import assert from "node:assert/strict";
import test from "node:test";
import { initialGallery, parseGalleryRecord } from "../src/lib/gallery-shared";

const photo = {
  id: "photo-1",
  src: "/product/photo.webp",
  caption: "Photo title",
  category: "facilities",
};

test("existing gallery photos remain valid", () => {
  assert.equal(
    parseGalleryRecord(initialGallery).items.length,
    initialGallery.items.length,
  );
});

test("empty gallery stays empty after deleting the last photo", () => {
  assert.deepEqual(parseGalleryRecord({ revision: 3, items: [] }), {
    revision: 3,
    items: [],
  });
});

test("titles are trimmed and provide the default image description", () => {
  const { items } = parseGalleryRecord({
    revision: 0,
    items: [{ ...photo, caption: " Updated title " }],
  });
  assert.equal(items[0].caption, "Updated title");
  assert.equal(items[0].alt, "Updated title");
});

test("HTTPS uploads and repeated image URLs with separate IDs are supported", () => {
  const first = {
    ...photo,
    src: "https://images.example.com/uploads/photo.webp",
  };
  assert.equal(
    parseGalleryRecord({
      revision: 1,
      items: [first, { ...first, id: "photo-2" }],
    }).items.length,
    2,
  );
});

test("rejects missing titles, unknown categories, duplicate IDs and invalid revisions", () => {
  for (const item of [
    { ...photo, caption: " " },
    { ...photo, category: "unknown" },
    { ...photo, featured: "yes" },
  ]) {
    assert.throws(() => parseGalleryRecord({ revision: 0, items: [item] }));
  }
  assert.throws(() =>
    parseGalleryRecord({ revision: 0, items: [photo, photo] }),
  );
  for (const revision of [-1, 0.5, "1", null])
    assert.throws(() => parseGalleryRecord({ revision, items: [] }));
});

test("rejects unsafe image sources", () => {
  for (const src of [
    "//example.com/photo.png",
    "javascript:alert(1)",
    "data:image/png;base64,abc",
    "http://example.com/photo.png",
    "https://user:password@example.com/photo.png",
    "/\\example.com/photo.png",
    "https://example.com/a b.png",
    "photo.png",
  ]) {
    assert.throws(
      () => parseGalleryRecord({ revision: 0, items: [{ ...photo, src }] }),
      src,
    );
  }
});
