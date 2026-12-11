# SEO and content audit

## Summary

This review covered the public routes in the generated sitemap and the source content used to render them. It is a technical and editorial review of the repository; production Search Console data, keyword research, and client-approved product or project evidence were not available in this workspace.

## Rendered-page crawl

The existing `npm run seo:audit` crawler checked 118 sitemap URLs and 39 legacy redirects against the local Next.js site. All 118 pages returned HTTP 200. The crawl found:

- Exactly one H1 and one `<main>` landmark on every public page.
- A title, meta description, canonical, Open Graph title/description/URL/image, and Twitter large-image card on every public page.
- Matching canonical and Open Graph URLs.
- Required Organization and WebSite schema on every page, breadcrumbs on detail pages, Product schema on product pages, and BlogPosting schema on article pages.
- No missing `alt` attributes, duplicate sitemap URLs, duplicate titles, or invalid legacy redirect destinations.
- The sitemap, `/llms.txt`, Open Graph image, missing-product response, private-page headers, and the 39 legacy redirects passed their checks.

The crawler reported `noindex` for all 118 pages and disallow-all in `robots.txt`. This local application has `VERCEL_ENV=preview` in `.env.local`; the preview safeguard intentionally prevents indexing. These are expected preview results, not evidence that production is noindex. A production-mode crawl is still required before launch.

The 13 hand-written main-page metadata entries have titles 40–58 characters long and descriptions 121–158 characters long. Product, application, article, case study, and job detail metadata is generated from the public record for that route.

The rendered crawl initially found 27 titles longer than 60 characters, mostly article and case-study records. Route-specific search-title overrides now shorten those titles while leaving visible article and case-study headings intact. The overrides preserve the main topic and, for case studies, the case-study context.

Six rendered meta descriptions initially exceeded 170 characters. Product pages now use their concise page subtitle as the search description unless an editor has saved a custom SEO description. The lithium-ion dry-room article now uses a concise search summary while retaining its full excerpt in the article itself. A final rendered check found no title longer than 60 characters and no description longer than 170 characters across the 118 crawled routes.

## H1 headings

All 118 rendered public routes have one H1. Shared route templates supply headings for product, application, blog, case study, and career details, so newly published records inherit the existing structure.

## Image descriptions

All rendered images have an `alt` attribute. Empty alt text appears on decorative imagery and repeated thumbnails whose adjacent links or buttons already provide the image's label. Keep those empty values where the image adds no additional information; describing every decorative image would create screen-reader noise.

The home-page starter client records use numbered labels such as “Client 1 logo.” The client-logo editor supports a real client name and a custom logo description, but the actual names cannot be inferred reliably from the numbered image files. Replace those starter labels with verified client names and descriptions in **Admin → Clients** when the names are confirmed. Do not guess client identities.

## Corrections applied

- Fixed the duplicated initial in “Lithium-ion battery production” in the industry source data and rebuilt the generated CMS content manifest.
- Added the Next.js 16 `data-scroll-behavior="smooth"` attribute to the root HTML element, preserving the site's smooth in-page scrolling while removing the route-transition warning.
- Made the responsive Casilica logo's automatic width explicit in the header and footer image styles to address the Next.js image-dimension warning observed during the crawl.

## Content optimisation scope

These are the page-content corrections to make next. The technical crawl cannot validate claims against company records, and those claims should not be rewritten as facts without an owner or source.

| Priority | Page group | Review and improve |
| --- | --- | --- |
| High | Application detail pages (root and generated industry sub-applications) | Many generated sub-application pages use the same fallback explanation and generic RH recommendation. Give priority pages unique process steps, moisture sources, failure modes, operating conditions, equipment selection rationale, and links to relevant products. Verify all RH/dew-point setpoints with an application engineer. |
| High | Case studies | Replace vague outcomes such as “significant decrease,” “defect rates slashed,” “near-zero,” and “100% seasonal consistency” with approved before/after figures, measurement periods, and project context. If there is no approved evidence, describe the delivered system and observed result without implying a measured guarantee. Confirm client naming and publication permission. |
| High | Technical blog articles | Review precise figures and regulatory or safety claims, add a primary source or engineering author review, and distinguish illustrative examples from measured performance. Expand articles around the question a searcher is trying to answer, with practical limits and links to the relevant application and product pages. |
| Medium | Product detail pages | Add model-specific capacity, operating envelope, options, and selection guidance where approved product data exists. Explain the intended application and constraints in distinct language for each product. Keep catalogue and enquiry calls to action close to the relevant product information. |
| Medium | Main industry, product, and application collection pages | Make each introduction answer who the page serves and which problem it solves. Check that filters and category copy use the terms customers use, while avoiding repeated keyword lists. |
| Medium | About, CSR, sustainability, and careers pages | Verify dated operational statistics, certifications, response times, energy and emissions statements, and facility claims. Add dates or qualifiers where a value changes over time. |
| Ongoing | CMS-managed images and client logos | For meaningful images, supply a short description of the visible subject and context. Keep alt blank for decorative backgrounds and redundant thumbnails. Use verified client names for logo descriptions. |

### Evidence needed for the remaining editorial pass

- Approved product datasheets and operating limits for each product family.
- Engineering review of application setpoints and technical explanations.
- Client-approved case-study figures, publication permissions, and measurement context.
- Sources or SME sign-off for quantitative, compliance, energy-saving, and safety claims in articles.
- Verified client names for the current numbered logo assets.
- Search Console query and landing-page data after the production site is live, to prioritise terms and pages by actual demand.

## Production verification

Before release, run the crawl against a production-configured deployment with `VERCEL_ENV=production` and `SITE_NOINDEX` unset or `false`. Confirm that public routes are indexable, `robots.txt` allows public pages while blocking private routes, and the canonical origin is `https://casilica.com`. The current local crawl ran in preview mode and therefore cannot confirm those production-only settings.
