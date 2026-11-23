# Website content studio

Open **Admin → Website Pages**, choose a page, and click text to type directly on the page. A typing cursor and a small editing toolbar appear. Press **Enter** or **Done** to finish; **Escape** cancels that inline editing session. Images and button destinations open in the inspector. Both editing methods stay synchronized. Changes appear immediately in the private canvas. Use **Save draft** to keep work for later or **Publish changes** to update the website. The toolbar supports desktop, tablet, mobile, and full-screen views. **Content fields** is an alternative section-based editor.

Header and footer content has a separate entry, **Header, footer & site details**. Blog posts, job openings, and case study records continue to use their existing collection editors, linked from the page library.

The editor also loads current database product and collection fields. New product URLs appear in the page library automatically. Page-specific visual edits override that page's presentation; use the collection editors to change a product, article, job, or case study everywhere it appears. Site settings preview enables editing only in the shared header and footer.

## Storage

`website_pages` stores sparse draft and published overrides, revision numbers, and timestamps. Existing source content remains the default. Saves require an admin session and same-origin requests. Optimistic locking rejects stale edits. Publishing invalidates the root layout so the next website request renders the published values. Draft content is never sent to public pages.

Apply both additive migrations once per database:

```sh
npm run cms:migrate
npm run cms:revisions:migrate
```

Both scripts read `.env.local` when present and otherwise use the process environment. The website-page migration creates only the `website_pages` table, whose definition is also included in the Drizzle schema.

The content revisions migration adds optimistic-lock counters to blog posts, job listings, and case studies. Admin edits and deletes include the revision they loaded; if another editor has saved first, the stale request is rejected so it cannot silently restore older content.

## Maintaining editable content

`pages.json` catalogs the existing page content, product details, generated application pages, and site settings. After adding source content, rebuild it with:

```sh
npm run cms:manifest
npm run cms:test
```

Public text uses `CmsText`; images, links, and native anchors use `CmsImage`, `CmsLink`, and `CmsAnchor` from `@/components/cms/content`. Their published rendering preserves the original layout. Preview-only editing outlines and click handling are activated by messages from the same-origin editor iframe. The optional `--migrate` flag wraps newly added public JSX. Review and format its changes before committing. Keep scripts, styles, and calculator logic outside editable copy.

Use `CmsOption` for dropdown labels so visual preview preserves valid native option markup. The manifest builder follows both alias imports and relative component imports; rebuild it after adding or changing shared page sections.

`AnimatedCounter` exposes its original number through `CmsText` during visual editing. Saved overrides render exactly as entered, including decimals, formatted numbers, zero, or empty text. The default public number keeps its count-up animation. Automatic list positions, gallery positions, result counts, and the copyright year are calculated by the layout and should remain outside `CmsText`, so changing a statistic cannot change an unrelated index with the same number.

The catalog includes short numbers and symbols, conditional text, constant lists, image and title lookup maps, generated destinations, innovation notes, and related product/application cards. Rebuild the catalog whenever these source defaults change. `cms:test` checks field coverage and validation plus server rendering of saved counter, text, image, and link overrides.

Field keys are derived from normalized original content and its kind. Repeated original text, image sources, or link destinations share a field within a page. Each page has independent overrides; changing a page does not change another page. Shared header and footer content is scoped separately. When changing original source copy, migrate any saved overrides whose field keys should be retained. This studio edits content in the established design; it does not add, delete, or rearrange page layouts.
