import assert from "node:assert/strict";
import { test } from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import { PathnameContext } from "next/dist/shared/lib/hooks-client-context.shared-runtime";
import {
  CmsImage,
  CmsLink,
  CmsText,
  SharedContentScope,
  WebsiteContentProvider,
} from "../src/components/cms/content";
import { AnimatedCounter } from "../src/components/ui/animated-counter";
import { contentKey, type ContentValues } from "../src/lib/cms-shared";

test("published counter edits render exactly, including formatted numbers and empty copy", () => {
  for (const copy of ["25", "12.5", "1,250", "25+", "", "0"]) {
    const markup = renderToStaticMarkup(
      <PathnameContext.Provider value="/about">
        <WebsiteContentProvider
          pages={{ "/about": { [contentKey("12")]: copy } }}
        >
          <AnimatedCounter value={12} />
        </WebsiteContentProvider>
      </PathnameContext.Provider>,
    );
    assert.equal(markup, `<span>${copy}</span>`);
  }
});

test("published text, symbols, images and links resolve in their page scope", () => {
  const overrides: ContentValues = {
    [contentKey("Heading")]: "Updated heading",
    [contentKey("+")]: " years",
    [contentKey("/original.png", "image")]: "/replacement.png",
    [contentKey("Original alt")]: "Updated alt",
    [contentKey("/products", "link")]: "/contact",
  };
  const markup = renderToStaticMarkup(
    <PathnameContext.Provider value="/about">
      <WebsiteContentProvider pages={{ "/about": overrides }}>
        <h1>
          <CmsText>Heading</CmsText>
        </h1>
        <CmsText>+</CmsText>
        <CmsImage
          src="/original.png"
          alt="Original alt"
          width={20}
          height={20}
        />
        <CmsLink href="/products">
          <CmsText>Heading</CmsText>
        </CmsLink>
      </WebsiteContentProvider>
    </PathnameContext.Provider>,
  );
  assert.ok(markup.includes("<h1>Updated heading</h1>"));
  assert.ok(markup.includes(" years"));
  assert.ok(markup.includes('src="/replacement.png"'));
  assert.ok(markup.includes('alt="Updated alt"'));
  assert.ok(markup.includes('href="/contact"'));
  assert.ok(
    !markup.includes("data-cms-key"),
    "public pages have no editor controls",
  );
});

test("page edits stay independent and shared navigation uses shared content", () => {
  const markup = renderToStaticMarkup(
    <PathnameContext.Provider value="/about">
      <WebsiteContentProvider
        pages={{
          "*": { [contentKey("Heading")]: "Shared heading" },
          "/": { [contentKey("Heading")]: "Home heading" },
          "/about": { [contentKey("Heading")]: "About heading" },
        }}
      >
        <CmsText>Heading</CmsText>
        <SharedContentScope>
          <CmsText>Heading</CmsText>
        </SharedContentScope>
      </WebsiteContentProvider>
    </PathnameContext.Provider>,
  );
  assert.equal(markup, "About headingShared heading");
});
