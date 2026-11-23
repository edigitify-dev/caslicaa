import assert from "node:assert/strict";
import { test } from "node:test";
import r2Assets from "../src/config/r2-assets.json";
import imageAliases from "../src/config/image-aliases.json";
import { resolveAssetUrl } from "../src/lib/asset-urls";

test("every migrated image resolves to its verified R2 URL", () => {
  const assets = r2Assets.assets as Record<string, string>;
  assert.ok(
    Object.keys(assets).length > 0,
    "sync images before testing the migration",
  );
  for (const [pathname, url] of Object.entries(assets)) {
    assert.equal(resolveAssetUrl(pathname), url);
    assert.equal(
      resolveAssetUrl(pathname.split("/").map(encodeURIComponent).join("/")),
      url,
    );
    assert.equal(
      resolveAssetUrl(`${pathname}?v=2#preview`),
      `${url}?v=2#preview`,
    );
    if (pathname.endsWith(".webp")) {
      const legacy = pathname.replace(/\.webp$/, ".png");
      assert.equal(resolveAssetUrl(legacy), assets[legacy] ?? url);
    }
  }
  for (const [legacy, canonical] of Object.entries(imageAliases)) {
    assert.equal(resolveAssetUrl(legacy), assets[canonical]);
    assert.equal(resolveAssetUrl(encodeURI(legacy)), assets[canonical]);
  }
});

test("external, unknown, and malformed URLs remain unchanged", () => {
  for (const source of [
    "https://example.com/uploads/image.png",
    "//example.com/image.png",
    "/new-upload.png",
    "/bad%escape.png",
    "/preloader.mp4",
  ]) {
    assert.equal(resolveAssetUrl(source), source);
  }
});
