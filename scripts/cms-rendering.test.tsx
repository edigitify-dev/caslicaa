import assert from "node:assert/strict";
import { test } from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import { PathnameContext } from "next/dist/shared/lib/hooks-client-context.shared-runtime";
import { ImageConfigContext } from "next/dist/shared/lib/image-config-context.shared-runtime";
import { imageConfigDefault } from "next/dist/shared/lib/image-config";
import r2Assets from "../src/config/r2-assets.json";
import pages from "../src/config/cms/pages.json";
import {
  CmsImage,
  CmsLink,
  CmsText,
  CmsOption,
  SharedContentScope,
  WebsiteContentProvider,
} from "../src/components/cms/content";
import { AnimatedCounter } from "../src/components/ui/animated-counter";
import {
  contentKey,
  productImageContentKey,
  productTextContentKey,
  type ContentValues,
} from "../src/lib/cms-shared";
import { ProductsSection } from "../src/components/sections/products-section";
import { ApplicationsTabsSection } from "../src/components/sections/applications-tabs-section";
import {
  getIndustryApplicationHref,
  getApplicationBySlug,
  slugify,
} from "../src/config/applications";
import { industries } from "../src/config/industries";
import { ProductCatalogProvider } from "../src/components/products/catalog-provider";
import { initialProducts, toCatalogProducts } from "../src/lib/products-shared";

test("all homepage industry cards resolve to existing process application pages", () => {
  const home = pages.find((page) => page.id === "home")!;
  for (const industry of industries) {
    const href = getIndustryApplicationHref(industry);
    assert.equal(
      href,
      `/applications/${slugify(industry.subApplications[0])}`,
      industry.title,
    );
    assert.ok(
      getApplicationBySlug(href.slice("/applications/".length)),
      industry.title,
    );
    assert.ok(
      home.fields.some((field) => field.key === contentKey(href, "link")),
      `${industry.title}: editable destination`,
    );
  }
  const markup = renderToStaticMarkup(<ApplicationsTabsSection />);
  assert.ok(!markup.includes('href="/industries/'));
  for (const slug of [
    "general-pharmaceutical-manufacturing",
    "ante-rooms-in-cold-storage",
    "hotel-club-indoor-pools",
  ])
    assert.ok(markup.includes(`href="/applications/${slug}"`), slug);
});

test("industry links fall back to valid related applications when process entries are missing", () => {
  const industry = { ...industries[0], subApplications: ["Unknown process"] };
  assert.equal(
    getIndustryApplicationHref(industry),
    "/applications/condensation-prevention",
  );
  const href = getIndustryApplicationHref({
    ...industry,
    subApplications: [],
    relatedApplications: [],
  });
  assert.ok(getApplicationBySlug(href.slice("/applications/".length)));
});

test("homepage cards follow saved main images despite stale layout data and CMS overrides", () => {
  const product = initialProducts.items[0];
  for (const mainImage of [
    "https://example.com/updated-product.webp",
    "https://example.com/replaced-product.webp",
  ]) {
    const markup = renderToStaticMarkup(
      <PathnameContext.Provider value="/">
        <WebsiteContentProvider
          pages={{
            "/": {
              [productImageContentKey(product.slug)]:
                "https://example.com/stale-card.webp",
              [contentKey(mainImage, "image")]:
                "https://example.com/stale-generic.webp",
              [productTextContentKey(product.slug, "heading")]:
                "Custom card heading",
            },
          }}
        >
          <ProductCatalogProvider
            products={toCatalogProducts([
              {
                ...product,
                mainImage: "https://example.com/stale-layout.webp",
              },
            ])}
          >
            <ProductsSection
              products={toCatalogProducts([{ ...product, mainImage }])}
            />
          </ProductCatalogProvider>
        </WebsiteContentProvider>
      </PathnameContext.Provider>,
    );
    assert.ok(markup.includes(`src="${mainImage}"`));
    assert.ok(!markup.includes("stale-card.webp"));
    assert.ok(!markup.includes("stale-generic.webp"));
    assert.ok(!markup.includes("stale-layout.webp"));
    assert.ok(markup.includes("Custom card heading"));
  }
});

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

test("published dropdown labels preserve valid option markup and form values", () => {
  const markup = renderToStaticMarkup(
    <PathnameContext.Provider value="/contact">
      <WebsiteContentProvider
        pages={{
          "/contact": { [contentKey("Request a Quote")]: "Discuss a project" },
        }}
      >
        <select>
          <CmsOption value="quote">Request a Quote</CmsOption>
        </select>
      </WebsiteContentProvider>
    </PathnameContext.Provider>,
  );
  assert.equal(
    markup,
    '<select><option value="quote">Discuss a project</option></select>',
  );
});

test("renamed images resolve for Vercel without changing CMS lookup keys", () => {
  const original = "/new/ChatGPT Image Sep 5, 2026 at 04_32_49 PM.png";
  const expected =
    (r2Assets.assets as Record<string, string>)["/new/factory-team.webp"] ??
    "/new/factory-team.webp";
  const imageConfig = {
    ...imageConfigDefault,
    remotePatterns: expected.startsWith("https:")
      ? [{ protocol: "https" as const, hostname: new URL(expected).hostname }]
      : [],
  };
  for (const source of [
    original,
    encodeURI(original),
    original.split("/").map(encodeURIComponent).join("/"),
  ]) {
    const markup = renderToStaticMarkup(
      <ImageConfigContext.Provider value={imageConfig}>
        <CmsImage src={source} alt="Factory" width={20} height={20} />
      </ImageConfigContext.Provider>,
    );
    const imageSrc = markup.match(/\bsrc="([^"]+)"/)?.[1];
    assert.ok(imageSrc);
    assert.equal(imageSrc, expected);
    assert.ok(!markup.includes("/_next/image"));
  }

  const markup = renderToStaticMarkup(
    <PathnameContext.Provider value="/about">
      <WebsiteContentProvider
        pages={{
          "/about": {
            [contentKey(original, "image")]: "/new/published.webp",
          },
        }}
      >
        <CmsImage src={original} alt="Factory" width={20} height={20} />
      </WebsiteContentProvider>
    </PathnameContext.Provider>,
  );
  assert.ok(markup.includes('src="/new/published.webp"'));

  const remote = "https://example.com/factory,team.png";
  assert.ok(
    renderToStaticMarkup(
      <CmsImage
        src={remote}
        alt="Factory"
        width={20}
        height={20}
        unoptimized
      />,
    ).includes(`src="${remote}"`),
  );
});

test("R2 product images bypass the optimizer after local path resolution", () => {
  const original = "/products/4 (1).webp";
  const remote = (r2Assets.assets as Record<string, string>)[original];
  assert.ok(remote);
  for (const src of [original, remote]) {
    const markup = renderToStaticMarkup(
      <CmsImage src={src} alt="Product" width={640} height={480} />,
    );
    assert.ok(markup.includes(`src="${remote}"`));
    assert.ok(!markup.includes("/_next/image"));
  }
});

test("local images still receive responsive optimization", () => {
  const markup = renderToStaticMarkup(
    <CmsImage
      src="/local-test-image.webp"
      alt="Local"
      width={640}
      height={480}
    />,
  );
  assert.ok(markup.includes("/_next/image"));
  assert.ok(markup.includes("srcSet="));
});
