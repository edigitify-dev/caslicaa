# Website content studio

Open **Admin → Website Pages**, choose a page, and click text to type directly on the page. A typing cursor and a small editing toolbar appear. Press **Enter** or **Done** to finish; **Escape** cancels that inline editing session. Images and button destinations open in the inspector. Both editing methods stay synchronized. Changes appear immediately in the private canvas. Use **Save draft** to keep work for later or **Publish changes** to update the website. The toolbar supports desktop, tablet, mobile, and full-screen views. **Content fields** is an alternative section-based editor.

Header and footer content has a separate entry, **Header, footer & site details**. Blog posts, job openings, and case study records continue to use their existing collection editors, linked from the page library.

## Storage

`website_pages` stores sparse draft and published overrides, revision numbers, and timestamps. Existing source content remains the default. Saves require an admin session and same-origin requests. Optimistic locking rejects stale edits. Publishing immediately expires the tagged published-content cache and invalidates the root layout. Draft content is never sent to public pages.

Apply the additive migration once per database:

```sh
npm run cms:migrate
```

This reads `.env.local` when present and otherwise uses the process environment. It creates only the new table. The same definition is included in the Drizzle schema.

## Maintaining editable content

`pages.json` catalogs the existing page content, product details, generated application pages, and site settings. After adding source content, rebuild it with:

```sh
npm run cms:manifest
npm run cms:test
```

Public text uses `CmsText`; images, links, and native anchors use `CmsImage`, `CmsLink`, and `CmsAnchor` from `@/components/cms/content`. Their published rendering preserves the original layout. Preview-only editing outlines and click handling are activated by messages from the same-origin editor iframe. The optional `--migrate` flag wraps newly added public JSX. Review and format its changes before committing. Keep scripts, styles, and calculator logic outside editable copy.

`AnimatedCounter` exposes its original number through `CmsText` during visual editing. Saved overrides render exactly as entered, including decimals, formatted numbers, zero, or empty text. The default public number keeps its count-up animation. Automatic list positions, gallery positions, result counts, and the copyright year are calculated by the layout and should remain outside `CmsText`, so changing a statistic cannot change an unrelated index with the same number.

The catalog includes short numbers and symbols, conditional text, constant lists, image and title lookup maps, generated destinations, innovation notes, and related product/application cards. Rebuild the catalog whenever these source defaults change. `cms:test` checks field coverage and validation plus server rendering of saved counter, text, image, and link overrides.

Field keys are derived from normalized original content and its kind. Repeated original text, image sources, or link destinations share a field within a page. Each page has independent overrides; changing a page does not change another page. Shared header and footer content is scoped separately. When changing original source copy, migrate any saved overrides whose field keys should be retained. This studio edits content in the established design; it does not add, delete, or rearrange page layouts.
