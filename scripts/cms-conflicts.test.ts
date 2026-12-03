import assert from "node:assert/strict";
import { test } from "node:test";
import { reconcilePageChanges } from "../src/lib/cms-conflicts";
import type {
  ContentValues,
  PageRecord,
  WebsitePage,
} from "../src/lib/cms-shared";

const page: WebsitePage = {
  id: "about",
  title: "About",
  path: "/about",
  category: "Company",
  description: "",
  image: "",
  fields: [
    {
      key: "heading",
      label: "Heading",
      group: "Hero",
      kind: "text",
      defaultValue: "Original heading",
    },
    {
      key: "image",
      label: "Image",
      group: "Hero",
      kind: "image",
      defaultValue: "/original.webp",
    },
  ],
};
const record = (
  draft: ContentValues,
  published: ContentValues = {},
): PageRecord => ({
  draft,
  published,
  revision: 2,
  updatedAt: null,
  publishedAt: null,
});

test("keeps independent changes from both editors without publishing them", () => {
  const latest = record({ image: "/new.webp" });
  const result = reconcilePageChanges(
    page,
    record({}),
    { heading: "My heading" },
    latest,
  );
  assert.deepEqual(result, {
    values: { heading: "My heading", image: "/new.webp" },
    conflicts: [],
  });
  assert.deepEqual(latest.draft, { image: "/new.webp" });
  assert.deepEqual(latest.published, {});
});

test("retains already-saved unpublished changes even with no unsaved edits", () => {
  const previous = record({ heading: "Saved at 10 PM" });
  const result = reconcilePageChanges(
    page,
    previous,
    previous.draft,
    record({ heading: "Saved at 10 PM", image: "/new.webp" }),
  );
  assert.deepEqual(result, {
    values: { heading: "Saved at 10 PM", image: "/new.webp" },
    conflicts: [],
  });
});

test("asks which version to keep when another editor replaced a saved draft", () => {
  const previous = record({ heading: "Saved at 10 PM" });
  const result = reconcilePageChanges(
    page,
    previous,
    previous.draft,
    record({ heading: "Newer heading" }),
  );
  assert.deepEqual(result.conflicts, [
    { key: "heading", yours: "Saved at 10 PM", latest: "Newer heading" },
  ]);
  assert.deepEqual(result.values, { heading: "Newer heading" });
});

test("does not restore stale published content over a newer edit", () => {
  const previous = record(
    { heading: "Old heading" },
    { heading: "Old heading" },
  );
  assert.deepEqual(
    reconcilePageChanges(
      page,
      previous,
      previous.draft,
      record({ heading: "New heading" }),
    ),
    {
      values: { heading: "New heading" },
      conflicts: [],
    },
  );
});

test("preserves cleared text and resets to original images", () => {
  const previous = record({ image: "/old.webp" }, { image: "/old.webp" });
  assert.deepEqual(
    reconcilePageChanges(
      page,
      previous,
      { heading: "" },
      record({ image: "/old.webp" }),
    ),
    {
      values: { heading: "" },
      conflicts: [],
    },
  );
  const result = reconcilePageChanges(
    page,
    previous,
    {},
    record({ image: "/other.webp" }),
  );
  assert.deepEqual(result.conflicts, [
    { key: "image", yours: "/original.webp", latest: "/other.webp" },
  ]);
});

test("identical concurrent edits need no conflict resolution", () => {
  assert.deepEqual(
    reconcilePageChanges(
      page,
      record({}),
      { heading: "Same" },
      record({ heading: "Same" }),
    ),
    {
      values: { heading: "Same" },
      conflicts: [],
    },
  );
});
