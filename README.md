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

## Gallery management

Run `npm run gallery:migrate` once for each database before using **Admin → Gallery** (`/admin/gallery`). This creates gallery storage without changing existing content. Configure `DATABASE_URL` and the R2 variables from `.env.example` for saving photos and uploading images.

Admins can add images, change titles, categories, subtitles and image descriptions, replace images, and remove photos. Saved changes appear on `/gallery`. Existing photos are retained on first use, and removing every photo leaves the gallery empty. Removal only removes the gallery entry; shared image files remain available elsewhere on the site.

Run `npm run gallery:test` for gallery validation checks.

## Product management

Run `npm run products:migrate` once for each database, then open **Admin → Products** (`/admin/products`). Admins can add, edit and delete products, including their URLs, images, descriptions, specifications, features and application links. Existing products are available on first use. Saved changes update the public catalog, detail pages, navigation and homepage product sections. Deleting products keeps shared image files intact.

Run `npm run products:test` for product validation checks.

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

| Command             | Description                       |
| ------------------- | --------------------------------- |
| `bun run dev`          | Start the frontend and backend dev server |
| `bun run build`        | Build for production                     |
| `bun run start`        | Run the frontend and backend production server |
| `bun run lint`         | Run ESLint                               |
| `bun run format`       | Format the codebase with Prettier        |
| `bun run format:check` | Check formatting without writing        |

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

# caslicaa
