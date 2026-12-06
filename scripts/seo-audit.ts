import fs from "node:fs";
import { load } from "cheerio";
import { absoluteUrl } from "../src/lib/seo";
import { seoPages } from "../src/config/seo-pages";
import { legacyRedirects } from "../src/config/legacy-redirects";

const origin = process.env.SEO_AUDIT_ORIGIN ?? "http://localhost:3000";
const errors: { path: string; issue: string }[] = [];
const results: {
  path: string;
  title: string;
  canonical: string;
  headings: number;
  types: string[];
}[] = [];
async function request(path: string, redirect: RequestRedirect = "follow") {
  return fetch(new URL(path, origin), {
    redirect,
    headers: { "User-Agent": "Twitterbot/1.0" },
    signal: AbortSignal.timeout(45000),
  });
}
async function main() {
  const sitemapResponse = await request("/sitemap.xml");
  if (!sitemapResponse.ok)
    throw new Error(`Sitemap returned ${sitemapResponse.status}`);
  const sitemap = load(await sitemapResponse.text(), { xmlMode: true });
  const urls = sitemap("url > loc")
    .toArray()
    .map((node) => sitemap(node).text());
  if (urls.length !== new Set(urls).size)
    errors.push({ path: "/sitemap.xml", issue: "Duplicate sitemap URLs" });
  for (const page of seoPages)
    if (!urls.includes(absoluteUrl(page.path)))
      errors.push({ path: page.path, issue: "Missing main page in sitemap" });
  for (const url of urls)
    if (
      new URL(url).origin !== new URL(absoluteUrl("/")).origin ||
      /\/admin|\/api\/|cms-preview/.test(url)
    )
      errors.push({ path: url, issue: "Invalid public sitemap URL" });
  const pending = urls.map((url) => new URL(url).pathname);
  await Promise.all(
    Array.from({ length: 3 }, async () => {
      while (pending.length) {
        const path = pending.shift()!;
        try {
          const response = await request(path);
          if (response.status !== 200)
            throw new Error(`HTTP ${response.status}`);
          const $ = load(await response.text());
          const canonicalValue = $("link[rel='canonical']").attr("href");
          const canonical = canonicalValue ? new URL(canonicalValue).href : "";
          const title = $("title").text().trim();
          const description = $("meta[name='description']").attr("content");
          if (canonical !== absoluteUrl(path))
            errors.push({ path, issue: `Wrong canonical: ${canonical}` });
          if (!title || !description)
            errors.push({ path, issue: "Missing title or description" });
          if ($("h1").length !== 1)
            errors.push({
              path,
              issue: `Expected one h1, found ${$("h1").length}`,
            });
          if ($("main").length !== 1)
            errors.push({
              path,
              issue: `Expected one main landmark, found ${$("main").length}`,
            });
          if ($("meta[name='robots']").attr("content")?.includes("noindex"))
            errors.push({ path, issue: "Public page is noindex" });
          for (const attribute of [
            "og:title",
            "og:description",
            "og:url",
            "og:image",
          ])
            if (!$(`meta[property='${attribute}']`).attr("content"))
              errors.push({ path, issue: `Missing ${attribute}` });
          const openGraphUrl = $("meta[property='og:url']").attr("content");
          if (!openGraphUrl || new URL(openGraphUrl).href !== canonical)
            errors.push({
              path,
              issue: "Open Graph URL differs from canonical",
            });
          if (
            $("meta[name='twitter:card']").attr("content") !==
            "summary_large_image"
          )
            errors.push({ path, issue: "Missing social card" });
          const schemas = $("script[type='application/ld+json']")
            .toArray()
            .flatMap((node) => {
              const schema = JSON.parse($(node).text());
              return schema["@graph"] ?? [schema];
            });
          const types = schemas.flatMap((schema) => schema["@type"] ?? []);
          for (const type of ["Organization", "WebSite"])
            if (!types.includes(type))
              errors.push({ path, issue: `Missing ${type} schema` });
          if (path !== "/" && !types.includes("BreadcrumbList"))
            errors.push({ path, issue: "Missing breadcrumb schema" });
          if (path.startsWith("/products/") && !types.includes("Product"))
            errors.push({ path, issue: "Missing product schema" });
          if (path.startsWith("/blog/") && !types.includes("BlogPosting"))
            errors.push({ path, issue: "Missing article schema" });
          if (
            $("img")
              .toArray()
              .some((node) => $(node).attr("alt") === undefined)
          )
            errors.push({ path, issue: "Image without alt attribute" });
          results.push({
            path,
            title,
            canonical,
            headings: $("h1").length,
            types,
          });
          if (results.length % 20 === 0)
            console.log(
              `Checked ${results.length}/${urls.length} public pages without executing JavaScript.`,
            );
        } catch (error) {
          errors.push({
            path,
            issue: error instanceof Error ? error.message : "Request failed",
          });
        }
      }
    }),
  );
  const titles = new Map<string, string>();
  for (const result of results) {
    if (titles.has(result.title))
      errors.push({
        path: result.path,
        issue: `Duplicate title with ${titles.get(result.title)}`,
      });
    else titles.set(result.title, result.path);
  }
  for (const redirect of legacyRedirects) {
    const response = await request(redirect.source, "manual");
    const location = response.headers.get("location");
    if (
      ![301, 308].includes(response.status) ||
      !location ||
      new URL(location, origin).pathname !== redirect.destination
    )
      errors.push({
        path: redirect.source,
        issue: `Legacy redirect failed (${response.status}, ${location})`,
      });
  }
  for (const path of [
    "/admin/login",
    "/about?cms-preview=1",
    "/api/catalogues/desiccant-dehumidifiers",
  ]) {
    const response = await request(path);
    if (!response.headers.get("x-robots-tag")?.includes("noindex"))
      errors.push({
        path,
        issue: "Private/editor response has no noindex header",
      });
  }
  const robots = await (await request("/robots.txt")).text();
  if (
    !robots.includes(absoluteUrl("/sitemap.xml")) ||
    !robots.includes("Disallow: /admin")
  )
    errors.push({ path: "/robots.txt", issue: "Invalid crawler rules" });
  const reference = await (await request("/llms.txt")).text();
  if (
    !reference.startsWith("# Casilica") ||
    !reference.includes(absoluteUrl("/products")) ||
    reference.includes("/admin/")
  )
    errors.push({ path: "/llms.txt", issue: "Invalid public AI reference" });
  const image = await request("/opengraph-image");
  if (
    !image.ok ||
    !image.headers.get("content-type")?.includes("image/png") ||
    (await image.arrayBuffer()).byteLength < 1000
  )
    errors.push({
      path: "/opengraph-image",
      issue: "Social preview image is missing or invalid",
    });
  const missing = await request("/products/seo-audit-missing-product");
  if (
    missing.status !== 404 &&
    !(await missing.text()).includes('name="robots" content="noindex"')
  )
    errors.push({
      path: "/products/seo-audit-missing-product",
      issue:
        "Missing products must return 404 or a streamed not-found noindex response",
    });
  const report = {
    origin,
    publicPages: urls.length,
    checked: results.length,
    legacyRedirects: legacyRedirects.length,
    errors,
    results,
  };
  const destination =
    process.env.SEO_AUDIT_REPORT ?? "/tmp/casilica-seo-audit.json";
  fs.writeFileSync(destination, JSON.stringify(report, null, 2));
  console.log(
    JSON.stringify(
      {
        publicPages: urls.length,
        checked: results.length,
        redirects: legacyRedirects.length,
        errors,
        report: destination,
      },
      null,
      2,
    ),
  );
  if (errors.length) process.exitCode = 1;
}
void main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
