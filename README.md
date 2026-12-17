# Caslica

A [Next.js](https://nextjs.org) application using the App Router, TypeScript, and Tailwind CSS, organized with a clean, scalable project structure.

## Getting Started

```bash
bun install
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the result.

The frontend and backend run together through Next.js. Pages are served by the App Router, and backend endpoints are available under `/api`, including the admin APIs under `/api/admin`.

For local development:

```bash
bun run dev
```

For a production build and server:

```bash
bun run build
bun run start
```

The production server starts on [http://localhost:3000](http://localhost:3000). Set the variables in `.env.local` using `.env.example` before using the database-backed admin features.

## Deployment storage

For Hostinger's managed Node.js web app hosting, select the **Next.js** preset,
**Node.js 22.x**, and **Bun**, with the project root as the root directory.
Use `bun run build` as the build command and retain the preset's `.next` output.
The build script uses Webpack so hosts with older glibc versions can fall back
to Next.js's WebAssembly compiler. `next.config.mjs` and its JSON data load
directly in Node.js, without requiring native SWC to compile configuration.

You can deploy from GitHub or upload a source ZIP through **Web App → Upload
your files**. Exclude `.env.local`, `node_modules`, and `.next` from uploads.
Set production values from `.env.example` in Hostinger's environment settings;
keep existing database, R2, and catalogue encryption settings when migrating.
Vercel-specific environment variables are not required on Hostinger.
Test on a temporary domain with `SITE_NOINDEX=true` before connecting the live
domain, then set the production `NEXT_PUBLIC_SITE_URL` and `SITE_NOINDEX=false`
and redeploy. Preserve HostGator's email DNS records when changing website DNS.

Site image sources live in `assets/images/`, outside the deployed `public/`
directory. Their public copies are stored in Cloudflare R2 with immutable,
content-hashed filenames. `src/config/r2-assets.json` records the verified public
URLs. Pages keep responsive Next.js image optimization, which fetches the source
from R2. Existing public image URLs, including old `.png` paths and CMS values,
continue working through rewrites. Admin uploads also go directly to R2.

After adding or replacing image sources in `assets/images/`:

```bash
npm run assets:optimize
npm run assets:sync
```

Sync uses the R2 settings from `.env.local`; an alternate file can be selected
with `npm run assets:sync -- --env-file /path/to/private.env`. Use `--dry-run` to
preview a sync. Credentials stay in environment files; the manifest contains only
public URLs. Sync verifies every public object's checksum before updating the
manifest and reuses existing objects on subsequent runs. Old objects are retained
so previous deployments can still load their images.

Keep authoring images in the ignored `assets/images/` directory; it is excluded
from Git and Vercel CLI uploads. The R2 manifest is committed and is sufficient
for builds. Do not move image files back into `public/`, because that would add
them to Vercel deployment output again. Local caches and secrets are also
excluded from uploads.

## Certifications

The public `/certifications` page displays certificates published through
**Admin → Certifications** (`/admin/certifications`). Administrators can add,
edit, reorder, unpublish and remove certificates, upload an image and/or PDF,
and set issuer, certificate number, description and validity dates. Images open
in an enlarged preview; attached PDFs are available to download. Drafts stay
out of the public collection. Removing an entry retains its uploaded R2 files
so shared documents are not deleted.

Run `npm run certifications:migrate` once against each database before using
the manager. This creates only the certificate table and preserves existing
content. The feature uses the existing database, admin session and R2 settings;
no additional credentials are required. The collection starts empty until real
certificates are uploaded. Run `npm run certifications:test` for validation,
admin access, persistence and concurrent-edit checks.
With the site running locally, `npm run certifications:browser` checks the
desktop and mobile flows using mocked writes and uploads. Set
`CERTIFICATIONS_CHECK_ORIGIN` for a local port other than 3106.

## Gallery management

Run `npm run gallery:migrate` once for each database before using **Admin → Gallery** (`/admin/gallery`). This creates gallery storage without changing existing content. Configure `DATABASE_URL` and the R2 variables from `.env.example` for saving gallery entries and uploading media.

Admins can use **Add photo** or **Add video**, change titles, categories, subtitles and media descriptions, replace uploads, and remove entries. Videos support MP4 and WebM files up to 100 MB, or a direct HTTPS video URL. Saved changes appear on `/gallery`, where video tiles open a player with playback controls alongside the existing photo previews. Existing photos are retained on first use, and removing every entry leaves the gallery empty. Removal only removes the gallery entry; shared media files remain available elsewhere on the site. Video support uses the existing gallery JSON storage and requires no additional database migration.

Run `npm run gallery:test` for gallery validation checks.

## Product management

Run `npm run products:migrate` once for each database, then open **Admin → Products** (`/admin/products`). Admins can add, edit and delete products, including their URLs, images, descriptions, specifications, features and application links. Existing products are available on first use. Saved changes update the public catalog, detail pages, navigation and homepage product sections. Deleting products keeps shared image files intact.

Run `npm run products:test` for product validation checks.
With a local development server running, `npm run products:browser` checks the
product editor's separate save and catalogue-upload forms using mocked APIs.

## Catalogue downloads

Every product detail page includes **Download catalogue**. Visitors must submit
their name, company, email and a WhatsApp number, and consent to the request and
WhatsApp delivery. Indian 10-digit mobile numbers are accepted without a country
code; international numbers can include their country code. Brevo sends a
six-digit code to the supplied email.
The server saves the contact details and requires the correct code before
unlocking the PDF. Only email ownership is verified; the phone format is checked
without SMS. A verified request permits one download for five minutes.
There are no public PDF links or verification bypasses.

Setup:

1. Run `npm run catalogues:migrate` against each database, including existing
   installations. This applies the additive email-verification migration without
   changing existing contacts, catalogue PDFs or download history. Historical
   records are not marked email-verified, and old unverified tokens stop working.
2. Use the existing `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`
   and `R2_BUCKET_NAME`. Catalogue objects are encrypted using AES-256-GCM before
   upload to that bucket, so its public image URLs cannot bypass the contact
   form. The server decrypts the PDF only for an authorized download request.
   No separate catalogue bucket is needed.
3. Configure `BREVO_API_KEY` and `BREVO_SENDER_EMAIL` on the server. The sender and
   domain must be verified/authenticated in Brevo, and transactional sending must
   be enabled for the account. `BREVO_SENDER_NAME` defaults to Casilica. Store
   credentials in `.env.local` locally and the hosting provider's environment in
   production; do not use `NEXT_PUBLIC_` variables for secrets.
4. Restart the server. Open **Admin → Products → Edit product → Product catalogue
   PDF** to upload, replace or remove the selected product's PDF (up to 10 MB).
   Catalogue uploads publish immediately, separately from the Save product button.
   For a new product, save it first, then reopen it to add its catalogue.
   PDFs can also be managed in **Admin → Catalogues & Leads** (`/admin/catalogues`).

The admin screen lists submitted details, email verification and download status, with 50 requests
per page. Each downloader row has a Delete action that permanently removes that
request and its contact details from the database after confirmation. This also
invalidates any unused download grant for that request; catalogue PDFs and other
leads are preserved. Removing a catalogue disables subsequent
downloads; replaced/removed objects remain encrypted in R2 and can be cleaned up
there. Previously downloaded copies cannot be revoked or prevented from being
shared by their recipients.

Indian 10-digit mobile numbers (e.g. `9876543210`) are stored with `+91`.
International numbers accept 8–15 digits and are stored with a leading `+`;
spaces, parentheses, periods and hyphens are removed before validation.
Download tokens are stored as SHA-256 hashes.
Missing Brevo/storage configuration, failed sends and unverified requests keep
downloads locked. Six-digit codes expire in ten minutes and allow five checks.
Resends invalidate the previous code, reset its attempt count and require a
60-second wait. Up to three emails can be sent for one request and three to one
email address per 15 minutes across all products. The app also caps total code
emails at 250 per UTC day by default (`CATALOGUE_EMAIL_DAILY_LIMIT`). Resends and
failed delivery attempts count toward these limits. Other Brevo emails share
the account quota, so allow headroom for campaigns and other transactional mail.

Codes are stored only as request/email-bound HMAC hashes. Set
`CATALOGUE_OTP_SECRET` to a stable random secret, or the app uses `ADMIN_SECRET`.
Keep it consistent across instances; changing it invalidates pending codes.
Codes are never returned by the API or logged. Legacy phone-OTP fields remain
unused. There is no production test mode that skips email verification.

Run `npm run catalogues:test` for contact validation and download access checks.

Encryption defaults to the existing `R2_SECRET_ACCESS_KEY`. Before rotating that
credential, set `CATALOGUE_ENCRYPTION_SECRET` to its previous value on each server
to preserve access to existing PDFs. An independent encryption secret may also
be configured before the first upload. Back up that secret along with the files;
changing it later requires re-uploading existing catalogues.

## SEO and AI search

For canonical-domain settings, metadata, sitemaps, structured data, legacy URL
redirects and deployment checks, see [SEO and generative search](docs/seo-geo.md).

## Multilingual content

The public website supports English and nine translated languages. Translation
uses bundled language files; visitors' text is never sent to a translation
provider. Only the selected language is downloaded. English source text remains
available for switching back, navigation, and updates from React or the CMS.
Headings, paragraphs, buttons, dropdown labels, placeholders, image descriptions,
and accessible labels are covered. Form values, URLs, model identifiers, and
editable CMS text are preserved. Arabic sets the document direction to RTL.

`src/i18n/source-manifest.json` records public copy from source files, published
CMS content, and the page audit. `complete.<language>.json` files contain the
translations. Existing curated translations are retained; technical terms in
`src/i18n/glossary.json` take precedence over automatically generated wording.
Technical abbreviations such as AHU, RH, and CFM use localized descriptions.
Generation expands these terms before translating complete sentences, preserving
numeric values, measurement scales, and model identifiers. FBD-AirMaXX has
localized display names in the glossary; product URLs and stored identifiers
retain their original spelling.

After changing public copy:

1. Run `npm run i18n:collect` to collect source defaults. To include current
   published CMS copy and all public URLs, run `npm run i18n:collect -- --live`
   with `DATABASE_URL` in `.env.local`. `I18N_AUDIT_ORIGIN` overrides the public
   site origin. Drafts and catalogue leads are never read by the audit.
2. Run `npm run i18n:generate` and review the changed language files. This
   maintenance command sends only public copy to Google's public translation
   endpoint, preserves brand names and placeholders, and saves progress for
   retries. The endpoint is used only during generation; its availability does
   not affect the deployed website. Translations can also be edited directly.
   `-- --language=fr` limits generation to one language.
   Use `-- --refresh-technical` after changing engineering terminology rules to
   regenerate affected existing entries.
   `-- --refresh-brands` updates entries containing localized product display names.
3. Run `npm run i18n:test`. It detects newly added source copy, missing entries
   across every audited page/language, lost placeholders, and glossary regressions.

For browser checks, install Chromium once with `npx playwright install chromium`
and run `npm run i18n:browser`. Tests cover all language switches, controls,
reactive content, source restoration, and CMS preview protection. An existing
Chromium can be selected with `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH`.
For a full rendered-page check, set `I18N_AUDIT_CACHE_DIR` to a local directory
when collecting live pages, then use the same variable for `i18n:browser`.
These captured HTML files and browser results are local audit artifacts.

## Project Structure

```
src/
├── app/                # Routes only — pages, layouts, route handlers
├── components/
│   ├── ui/              # Reusable, presentational primitives (Button, Input, ...)
│   └── layout/           # Structural layout pieces (Header, Footer, ...)
├── features/            # Feature-scoped modules (components/hooks/logic per domain)
├── hooks/                # Shared, reusable React hooks
├── lib/                  # Framework-agnostic utilities and helpers
├── services/              # Data-fetching / external API layer
├── config/                 # App-wide configuration and constants
└── types/                   # Shared TypeScript types
```

**Guidelines**

- `app/` stays thin — route files should compose components, not contain business logic.
- Anything used by a single feature belongs inside `features/<name>/`; promote it to a top-level folder only once shared by more than one feature.
- Import paths use the `@/*` alias mapped to `src/*` (see `tsconfig.json`).

## Scripts

| Command                | Description                                    |
| ---------------------- | ---------------------------------------------- |
| `bun run dev`          | Start the frontend and backend dev server      |
| `bun run build`        | Build for production                           |
| `bun run start`        | Run the frontend and backend production server |
| `bun run lint`         | Run ESLint                                     |
| `bun run format`       | Format the codebase with Prettier              |
| `bun run format:check` | Check formatting without writing               |

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

# caslicaa
