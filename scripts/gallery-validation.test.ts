import assert from "node:assert/strict";
import test from "node:test";
import {
  createGalleryCategorySlug,
  initialGallery,
  parseGalleryRecord,
} from "../src/lib/gallery-shared";
import {
  hasVideoSignature,
  MAX_VIDEO_UPLOAD_BYTES,
  VIDEO_UPLOAD_TYPES,
  videoUploadError,
} from "../src/lib/video-upload";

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
  assert.ok(
    parseGalleryRecord(initialGallery).items.every(
      (item) => item.mediaType === "image",
    ),
  );
});

test("video type and source survive a mixed gallery save alongside existing photos", () => {
  const video = {
    ...photo,
    id: "video-1",
    src: "https://media.example.com/uploads/plant-tour.mp4",
    mediaType: "video",
    caption: "Plant tour",
  };
  const saved = parseGalleryRecord({ revision: 2, items: [photo, video] });
  assert.equal(saved.items[0].mediaType, "image");
  assert.equal(saved.items[1].mediaType, "video");
  assert.equal(saved.items[1].src, video.src);
  assert.equal(saved.items[1].alt, video.caption);
  assert.deepEqual(parseGalleryRecord(saved), saved);
});

test("rejects unknown media types and unsafe video sources", () => {
  for (const mediaType of ["audio", "VIDEO", null, 1]) {
    assert.throws(() =>
      parseGalleryRecord({
        revision: 0,
        items: [{ ...photo, mediaType }],
      }),
    );
  }
  for (const src of [
    "javascript:alert(1)",
    "data:video/mp4;base64,abc",
    "//example.com/clip.mp4",
  ]) {
    assert.throws(() =>
      parseGalleryRecord({
        revision: 0,
        items: [{ ...photo, mediaType: "video", src }],
      }),
    );
  }
});

test("video upload validation accepts MP4 and WebM up to 100MB", () => {
  for (const type of Object.keys(VIDEO_UPLOAD_TYPES)) {
    assert.equal(videoUploadError({ type, size: 1 }), null);
    assert.equal(
      videoUploadError({ type, size: MAX_VIDEO_UPLOAD_BYTES }),
      null,
    );
    assert.match(
      videoUploadError({ type, size: MAX_VIDEO_UPLOAD_BYTES + 1 })!,
      /100MB/,
    );
    assert.match(videoUploadError({ type, size: 0 })!, /empty/);
  }
  for (const type of ["video/quicktime", "image/png", "text/html", ""]) {
    assert.match(videoUploadError({ type, size: 100 })!, /MP4 or WebM/);
  }
});

test("video container headers must match the declared type", () => {
  const mp4 = Buffer.from([
    0, 0, 0, 24, 0x66, 0x74, 0x79, 0x70, 0x69, 0x73, 0x6f, 0x6d,
  ]);
  const webm = Buffer.from([0x1a, 0x45, 0xdf, 0xa3, 0x9f]);
  assert.equal(hasVideoSignature(mp4, "video/mp4"), true);
  assert.equal(hasVideoSignature(webm, "video/webm"), true);
  assert.equal(hasVideoSignature(mp4, "video/webm"), false);
  assert.equal(hasVideoSignature(webm, "video/mp4"), false);
  assert.equal(
    hasVideoSignature(Buffer.from("<script>bad</script>"), "video/mp4"),
    false,
  );
  assert.equal(hasVideoSignature(Buffer.alloc(0), "video/webm"), false);
  assert.equal(hasVideoSignature(mp4.subarray(0, 8), "video/mp4"), false);
});

test("empty gallery stays empty after deleting the last photo", () => {
  assert.deepEqual(parseGalleryRecord({ revision: 3, items: [] }), {
    revision: 3,
    items: [],
    categories: initialGallery.categories,
  });
});

test("custom categories and their photos survive saves and deletion of the last photo", () => {
  const category = { slug: "events", label: "Events" };
  const saved = parseGalleryRecord({
    revision: 1,
    categories: [category],
    items: [{ ...photo, category: category.slug }],
  });
  assert.deepEqual(saved.categories, [...initialGallery.categories, category]);
  assert.equal(saved.items[0].category, category.slug);
  assert.deepEqual(parseGalleryRecord(saved), saved);
  const empty = parseGalleryRecord({ ...saved, items: [] });
  assert.deepEqual(empty.categories, saved.categories);
  assert.deepEqual(empty.items, []);
});

test("category slugs normalize names and invalid or duplicate categories are rejected", () => {
  assert.equal(createGalleryCategorySlug("  Café & Events  "), "cafe-events");
  for (const categories of [
    [{ slug: "all", label: "All" }],
    [{ slug: "bad slug", label: "Bad slug" }],
    [{ slug: "events", label: " " }],
    [{ slug: "events", label: "x".repeat(81) }],
    [
      { slug: "events", label: "Events" },
      { slug: "events", label: "Other" },
    ],
    [
      { slug: "events", label: "Events" },
      { slug: "other", label: "EVENTS" },
    ],
    [{ slug: "other", label: "Facilities" }],
    Array.from({ length: 98 }, (_, index) => ({
      slug: `category-${index}`,
      label: `Category ${index}`,
    })),
  ]) {
    assert.throws(() =>
      parseGalleryRecord({ revision: 0, categories, items: [] }),
    );
  }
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
