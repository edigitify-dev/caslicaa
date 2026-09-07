# Admin Panel Implementation Tasks

## Phase 1: Dependencies & Setup
- [ ] Install required packages (drizzle-orm, @neondatabase/serverless, @aws-sdk/client-s3, bcryptjs, jose, @aws-sdk/s3-request-presigner)
- [ ] Update .env.example with all required env vars
- [ ] Update next.config.ts with R2 remote image patterns

## Phase 2: Database & Storage Core
- [ ] Create src/db/schema.ts (blogs, jobs, case_studies, admin_users tables)
- [ ] Create src/db/index.ts (Neon connection + Drizzle client)
- [ ] Create src/lib/r2.ts (S3 client for R2 + upload/delete helpers)
- [ ] Create src/lib/auth.ts (password hash, JWT sign/verify)

## Phase 3: API Routes
- [x] POST /api/admin/auth/login
- [x] POST /api/admin/auth/logout
- [x] POST /api/admin/upload (R2 image upload)
- [x] GET/POST /api/admin/blogs
- [x] GET/PUT/DELETE /api/admin/blogs/[id]
- [x] GET/POST /api/admin/jobs
- [x] GET/PUT/DELETE /api/admin/jobs/[id]
- [x] GET/POST /api/admin/case-studies
- [x] GET/PUT/DELETE /api/admin/case-studies/[id]
- [x] POST /api/admin/setup (seed admin user)

## Phase 4: Admin UI Pages
- [x] src/app/admin/layout.tsx (sidebar + auth guard)
- [x] src/app/admin/login/page.tsx (login form)
- [x] src/app/admin/page.tsx (dashboard overview)
- [x] src/app/admin/blogs/page.tsx (list)
- [x] src/app/admin/blogs/new/page.tsx (create)
- [x] src/app/admin/blogs/[id]/page.tsx (edit)
- [x] src/app/admin/jobs/page.tsx (list)
- [x] src/app/admin/jobs/new/page.tsx (create)
- [x] src/app/admin/jobs/[id]/page.tsx (edit)
- [x] src/app/admin/case-studies/page.tsx (list)
- [x] src/app/admin/case-studies/new/page.tsx (create)
- [x] src/app/admin/case-studies/[id]/page.tsx (edit)

## Phase 5: Admin Shared Components
- [x] src/components/admin/sidebar.tsx
- [x] src/components/admin/image-uploader.tsx
- [x] src/components/admin/data-table.tsx
- [x] src/components/admin/form-field.tsx
- [x] src/components/admin/dynamic-list-field.tsx (for arrays like responsibilities, tags)

## Phase 6: Public Data Fetchers
- [x] src/lib/data-fetchers.ts (DB-first, static fallback)
- [x] Update /blog page to use data fetcher
- [x] Update /careers page to use data fetcher
- [x] Update /case-studies page to use data fetcher

## Phase 7: Verify
- [x] npx tsc --noEmit
- [x] bun run build
