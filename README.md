# Caslica

A [Next.js](https://nextjs.org) application using the App Router, TypeScript, and Tailwind CSS, organized with a clean, scalable project structure.

## Getting Started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to see the result.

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
| `pnpm dev`          | Start the dev server              |
| `pnpm build`        | Build for production              |
| `pnpm start`        | Run the production build          |
| `pnpm lint`         | Run ESLint                        |
| `pnpm format`       | Format the codebase with Prettier |
| `pnpm format:check` | Check formatting without writing  |

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

# caslicaa
