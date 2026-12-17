import assert from "node:assert/strict";
import { test } from "node:test";
import { resolveSiteOrigin, DEFAULT_SITE_ORIGIN } from "../src/lib/site-url";
import {
  absoluteUrl,
  createPageMetadata,
  getProductSeo,
  serializeJsonLd,
  isoDate,
  organizationSchema,
} from "../src/lib/seo";
import {
  productSchema,
  blogSchema,
  detailPageSchema,
} from "../src/lib/seo-schemas";
import { seoPages } from "../src/config/seo-pages";
import { legacyRedirects } from "../src/config/legacy-redirects";
import { detailedProducts } from "../src/config/products";
import { blogPosts } from "../src/config/blogs";
import { getApplicationBySlug } from "../src/config/applications";
import robots from "../src/app/robots";
import { migrateLegacyContactValues } from "../src/lib/cms-contact-values";
import { contentKey } from "../src/lib/cms-shared";
import { siteConfig } from "../src/config/site";

test("industry copy corrections preserve saved CMS edits and cleared text", () => {
  const previous = contentKey(
    "LLithium-ion battery production requires ultra-low humidity to ensure safety, performance, and shelf life.",
  );
  const current = contentKey(
    "Lithium-ion battery production requires ultra-low humidity to ensure safety, performance, and shelf life.",
  );
  for (const value of ["Saved industry description", ""]) {
    assert.deepEqual(migrateLegacyContactValues({ [previous]: value }), {
      [current]: value,
    });
  }
  assert.deepEqual(
    migrateLegacyContactValues({
      [previous]: "Old override",
      [current]: "New override",
    }),
    { [current]: "New override" },
  );
});

test("canonical origin rejects localhost, malformed values and embedded credentials", () => {
  for (const value of [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "http://[::1]:3000",
    "javascript:alert(1)",
    "not a url",
    "https://user:secret@example.com",
  ])
    assert.equal(resolveSiteOrigin(value), DEFAULT_SITE_ORIGIN);
  assert.equal(DEFAULT_SITE_ORIGIN, "https://casilica.com");
  assert.equal(
    resolveSiteOrigin("https://casilica.com/path?preview=1"),
    DEFAULT_SITE_ORIGIN,
  );
});

test("canonical paths exclude fragments and query strings without allowing another origin", () => {
  assert.equal(
    absoluteUrl("/products/desiccant-rotor?cms-preview=1#photos"),
    `${resolveSiteOrigin()}/products/desiccant-rotor`,
  );
  assert.throws(() => absoluteUrl("//example.com/products"));
  assert.throws(() => absoluteUrl("/\\example.com/products"));
});

test("all main pages have distinct titles, canonical URLs and complete social previews", () => {
  assert.ok(seoPages.some((page) => page.path === "/certifications"));
  assert.equal(
    new Set(seoPages.map((page) => page.title)).size,
    seoPages.length,
  );
  for (const page of seoPages) {
    const metadata = createPageMetadata(page);
    assert.equal(metadata.alternates?.canonical, absoluteUrl(page.path));
    assert.ok(metadata.openGraph && metadata.twitter);
    assert.equal(metadata.description, page.description);
    assert.equal(
      metadata.alternates?.languages,
      undefined,
      "Do not invent indexable language URLs for browser-only translations",
    );
  }
});

test("JSON-LD serialization cannot close its script element", () => {
  const value = {
    name: '</script><script>alert("test")</script>',
    description: "line\u2028break\u2029",
  };
  const serialized = serializeJsonLd(value);
  assert.ok(!serialized.includes("<"));
  assert.deepEqual(JSON.parse(serialized), value);
});

test("product SEO overrides update search and social metadata while keeping the product URL", () => {
  const product = {
    ...detailedProducts[0],
    seoTitle: " Industrial Moisture Control ",
    seoDescription: " Engineered <b>humidity control</b> for industry. ",
  };
  const metadata = createPageMetadata(getProductSeo(product));
  assert.deepEqual(metadata.title, {
    absolute: "Industrial Moisture Control | Casilica",
  });
  assert.equal(
    metadata.description,
    "Engineered humidity control for industry.",
  );
  assert.equal(
    metadata.openGraph?.title,
    "Industrial Moisture Control | Casilica",
  );
  assert.equal(metadata.openGraph?.description, metadata.description);
  assert.equal(
    metadata.twitter?.title,
    "Industrial Moisture Control | Casilica",
  );
  assert.equal(metadata.twitter?.description, metadata.description);
  assert.equal(
    metadata.alternates?.canonical,
    absoluteUrl(`/products/${product.slug}`),
  );
  assert.equal(productSchema(product)["@graph"][0].name, product.title);
  assert.equal(
    productSchema(product)["@graph"][0].description,
    product.description,
  );
});

test("legacy and cleared product SEO fields fall back independently to product details", () => {
  const product = detailedProducts[0];
  for (const overrides of [{}, { seoTitle: " ", seoDescription: "" }]) {
    const seo = getProductSeo({ ...product, ...overrides });
    assert.equal(seo.title, `${product.title} | Casilica`);
    assert.equal(seo.description, product.description);
  }
  assert.equal(
    getProductSeo({ ...product, seoTitle: "Casilica Dehumidifiers" }).title,
    "Casilica Dehumidifiers",
  );
  assert.equal(
    getProductSeo({ ...product, seoTitle: "Custom title" }).description,
    product.description,
  );
  assert.equal(
    getProductSeo({ ...product, seoDescription: "Custom summary" }).title,
    `${product.title} | Casilica`,
  );
});

test("product schema matches real specifications and never invents prices or ratings", () => {
  const product = detailedProducts[0];
  const schema = productSchema(product)["@graph"][0];
  assert.equal(schema["@type"], "Product");
  assert.equal(schema.name, product.title);
  assert.deepEqual(
    schema.additionalProperty?.map((item) => item.value),
    product.specifications.map((item) => item.value),
  );
  assert.ok(!("offers" in schema) && !("aggregateRating" in schema));
});

test("blog schema uses the published author, article text and real publication date", () => {
  const post = blogPosts[0];
  const article = blogSchema(post)["@graph"][0];
  assert.equal(article["@type"], "BlogPosting");
  assert.equal(article.headline, post.title);
  assert.equal(article.author?.name, post.author.name);
  assert.equal(article.datePublished, isoDate(post.publishedAt));
  assert.ok(article.articleBody?.includes(post.content.intro));
  assert.equal(isoDate("not a publication date"), undefined);
  assert.equal(isoDate("Sep 04, 2026"), "2026-09-04");
  assert.equal(isoDate("2026-02-31"), undefined);
});

test("breadcrumbs do not duplicate Home and organization data has no placeholder phone", () => {
  const schema = detailPageSchema("/about", "About Us", "About Casilica", {
    name: "Home",
    path: "/",
  });
  assert.equal(schema["@graph"][1].itemListElement?.length, 2);
  assert.ok(!JSON.stringify(organizationSchema()).includes("123 456"));
});

test("legacy indexed URLs redirect to existing public pages without a redirect loop", () => {
  const sources = new Set(legacyRedirects.map((item) => item.source));
  assert.equal(sources.size, legacyRedirects.length);
  const main = new Set<string>(seoPages.map((page) => page.path));
  const products = new Set(
    detailedProducts.map((product) => `/products/${product.slug}`),
  );
  for (const redirect of legacyRedirects) {
    assert.ok(
      !sources.has(
        redirect.destination as (typeof legacyRedirects)[number]["source"],
      ),
    );
    assert.ok(
      main.has(redirect.destination) ||
        products.has(redirect.destination) ||
        redirect.destination === "/sitemap.xml" ||
        (redirect.destination.startsWith("/applications/") &&
          getApplicationBySlug(redirect.destination.split("/").at(-1)!)),
      redirect.destination,
    );
  }
});

test("crawler rules expose public pages and block admin, API and editor previews", () => {
  const config = robots();
  assert.equal(config.sitemap, absoluteUrl("/sitemap.xml"));
  const rules = Array.isArray(config.rules) ? config.rules[0] : config.rules;
  assert.equal(rules.userAgent, "*");
  if (
    process.env.VERCEL_ENV !== "preview" &&
    process.env.SITE_NOINDEX !== "true"
  ) {
    assert.equal(rules.allow, "/");
    assert.ok(
      Array.isArray(rules.disallow) && rules.disallow.includes("/admin"),
    );
  } else assert.equal(rules.disallow, "/");
});

test("Vercel previews explicitly opt out of indexing", () => {
  const previous = process.env.VERCEL_ENV;
  try {
    process.env.VERCEL_ENV = "preview";
    const config = robots();
    const rules = Array.isArray(config.rules) ? config.rules[0] : config.rules;
    assert.equal(rules.disallow, "/");
    const directive = createPageMetadata(seoPages[0]).robots;
    assert.ok(directive && typeof directive !== "string");
    assert.equal(directive.index, false);
  } finally {
    if (previous === undefined) delete process.env.VERCEL_ENV;
    else process.env.VERCEL_ENV = previous;
  }
});

test("correcting the footer phone preserves saved CMS edits, cleared values and new-field precedence", () => {
  const previous = contentKey("+91 123 456 7890");
  const current = contentKey(siteConfig.phone);
  assert.equal(
    migrateLegacyContactValues({ [previous]: "+91-9999999999" })[current],
    "+91-9999999999",
  );
  assert.equal(migrateLegacyContactValues({ [previous]: "" })[current], "");
  const migrated = migrateLegacyContactValues({
    [previous]: "old number",
    [current]: "new number",
  });
  assert.equal(migrated[current], "new number");
  assert.ok(!(previous in migrated));
});
