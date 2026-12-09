# SEO and generative search

The canonical production origin is **https://casilica.com**. Set
`NEXT_PUBLIC_SITE_URL=https://casilica.com` in the production environment before
building. Localhost configuration falls back to that public origin for metadata;
it does not change the development server's address.

## What is implemented

- Unique titles, descriptions, canonical links, Open Graph and Twitter metadata
  for the 13 main pages and every current product, application, blog article,
  case study and active career detail page.
- An automatically generated `/sitemap.xml`, including public image URLs and
  actual modification dates when the database provides them. Product and job
  additions/removals follow the same public collections as the website.
- `/robots.txt` allows public content. Admin, API and editor-preview responses
  also carry `X-Robots-Tag: noindex, nofollow`. Vercel previews and sites with
  `SITE_NOINDEX=true` opt out of indexing.
- Server-rendered Organization, WebSite, WebPage, BreadcrumbList, Product and
  BlogPosting JSON-LD. Product specifications, article authors and dates come
  from the records displayed publicly. Quote-based products do not publish
  fictional offers, prices, ratings or reviews.
- A branded 1200×630 Open Graph image and page-specific social metadata.
- A visible R&D heading, a single main landmark on the homepage, and office
  contact details matching the company's existing public contact page.
- A no-JavaScript fallback hides the video overlay and reveals text content
  without removing animations for visitors with JavaScript enabled.
- Permanent redirects for the verified legacy `.html` pages and old brochure
  URLs. Brochure URLs lead to product pages with the catalogue request flow;
  they do not bypass email verification. The `www` host redirects to the
  canonical non-`www` domain.
- Request-scoped memoization avoids duplicate collection reads between page
  metadata and server rendering, while subsequent requests still read current
  published data.
- `/llms.txt` provides a readable index of the published website for agents.
  It is an optional reference file, not an indexing requirement or a promise of
  inclusion in AI-generated answers.

## Product SEO settings

Open **Admin → Products → Edit product → Google SEO** to set an optional
SEO title and meta description for each product. The search preview updates as
you type, including the Casilica title suffix and canonical product URL. Click
**Save product** to publish these settings with the product. Blank fields fall
back independently to the product title and description; clearing a field
restores that automatic value. Existing products need no migration.

These settings update the page title, meta description, Open Graph and Twitter
metadata. Product structured data continues to describe the visible product
details. Google may choose different wording for its results.

## Validation

```bash
npm run seo:test
npm run cms:test
npm run i18n:test
VERCEL_ENV=production SITE_NOINDEX=false npm run build -- --webpack
VERCEL_ENV=production SITE_NOINDEX=false npm run start -- --port 3100
SEO_AUDIT_ORIGIN=http://localhost:3100 npm run seo:audit
```

The audit follows the generated sitemap, fetches every page without JavaScript,
checks page metadata and JSON-LD, verifies the legacy redirects and private-page
headers, and confirms that the social image and AI reference respond correctly.
Its JSON report defaults to `/tmp/casilica-seo-audit.json`; set
`SEO_AUDIT_REPORT` to select another local destination.

The language browser suite (`npm run i18n:browser`) verifies the language
switcher separately. New published wording still needs the translation sync
described in the repository README.

## Deployment and search-engine setup

1. Connect both `casilica.com` and `www.casilica.com` to the new application. The
   domain currently serves the previous website, so code changes in this
   repository do not optimize that live installation until the domain moves.
2. Set the canonical environment value above and ensure `SITE_NOINDEX` is false
   for production. Keep preview deployments non-indexable.
3. Add the real Google Search Console and Bing Webmaster verification values
   as `GOOGLE_SITE_VERIFICATION` and `BING_SITE_VERIFICATION` if using meta-tag
   verification. Domain/DNS verification can be completed in those services
   instead. No ownership tokens are fabricated or included in source control.
4. Submit `https://casilica.com/sitemap.xml` after launch. Inspect representative
   product/article URLs and validate the deployed JSON-LD with Google's Rich
   Results Test and the Schema.org validator.
5. Monitor crawl errors, indexed pages, search queries and actual enquiries after
   launch. Recheck redirects when retiring or replacing pages.

## Language indexing

The current site translates content in the browser after a visitor explicitly
chooses a language. These choices share one URL and the initial server response
is English. No alternate-language URLs or `hreflang` tags are invented for those
choices. They remain visitor-facing translations rather than independently
indexable language editions.

For multilingual search visibility, the next architectural step is dedicated
language URLs with translated server-rendered HTML, metadata and internal links,
self-canonical language pages, reciprocal `hreflang`, and sitemap alternates.
This should preserve existing URLs and CMS preview behavior. [Google recommends
separate URLs for language editions](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites).

## Content and sources

The work follows [Google's guidance for generative AI search](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide):
useful public content and normal SEO fundamentals remain the foundation. Keep
technical explanations, application limits, genuine project outcomes and
engineering authorship accurate and current. Structured data should describe
what visitors can actually read. Do not add hidden AI instructions or unsupported
performance claims to influence answer engines.

The business phone and office addresses were checked against the company's
[existing contact page](https://casilica.com/contact.html). Legacy redirects were
mapped from its public navigation and [legacy sitemap](https://casilica.com/sitemap.html).
Maintain those details when the company changes them. The optional reference file
follows the [llms.txt proposal](https://llmstxt.org/).
