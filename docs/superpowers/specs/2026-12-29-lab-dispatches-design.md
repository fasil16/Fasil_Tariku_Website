# Lab Dispatches (Project News & Updates) — Design Spec

Date: 2026-12-29
Owner: Fasil Tariku Wondafrash
Status: Approved

## Goal

Add a **Lab Dispatches** system allowing Fasil to publish, edit, pin, unpublish, delete, and attach photos to project news and general updates from a password-protected browser composer (`/admin`), backed by **Supabase** (Postgres + Auth + Storage). Updates appear live on the website (homepage preview, subtle Hero signal pill, and `/updates` archive) and expose a clean read-only JSON endpoint (`GET /api/dispatches`) ready for the Flutter Android app later.

## Architecture

- **Database & Auth & Storage:** Supabase (`@supabase/supabase-js`).
  - Table: `public.dispatches` (`id`, `title`, `category`, `body`, `image_url`, `image_path`, `link_url`, `link_label`, `project_id`, `pinned`, `published`, `created_at`, `updated_at`).
  - Storage bucket: `dispatch-images` (public read, authenticated admin write/delete, ≤ 5 MB, JPEG/PNG/WebP).
  - Row Level Security (RLS):
    - Anonymous/public callers may `SELECT` rows where `published = true`.
    - Only the allowlisted admin email(s) stored in `public.admin_emails` (checked via `auth.jwt() ->> 'email'`) may read drafts, insert, update, delete rows, and manage objects in `dispatch-images`.
- **Fallback Behavior:** If `NEXT_PUBLIC_SUPABASE_URL` or `NEXT_PUBLIC_SUPABASE_ANON_KEY` is absent (or a read fails), public routes fall back seamlessly to 2 curated starter dispatches in `src/data/portfolio.ts` with zero errors or developer banners. `/admin` displays a concise setup checklist when unconfigured.
- **Freshness:** `/` and `/updates` use `revalidate = 60` so updates propagate automatically without rebuilds. `GET /api/dispatches` runs dynamically with `Cache-Control: public, s-maxage=30, stale-while-revalidate=120`.

## Components & Routes

| Path | Responsibility |
| --- | --- |
| `supabase/schema.sql` | Copy-paste SQL creating `dispatches`, `admin_emails`, `updated_at` trigger, RLS policies, and `dispatch-images` bucket policies. |
| `src/lib/supabase.ts` | Lazy browser & public server Supabase client factory + `isSupabaseConfigured()` guard. |
| `src/lib/dispatches.ts` | Shared types, category constants, URL/image validators, starter fallback dispatches, and `fetchPublishedDispatches()` query helper. |
| `src/app/api/dispatches/route.ts` | Read-only JSON endpoint (`GET`) supporting `?category=` and `?project_id=` filters, ready for Android app consumption. |
| `src/components/sections/DispatchesSection.tsx` | Homepage `#updates` section placed between `MediaSection` and `AppDownloadSection`, displaying latest 3 published dispatches + link to `/updates`. |
| `src/components/ui/DispatchCard.tsx` | Reusable architectural Dispatch card used on `/`, `/updates`, and live preview inside `/admin`. |
| `src/components/sections/Hero.tsx` | Subtle optional "Latest Signal" pill linking directly to `#updates`. |
| `src/app/updates/page.tsx` + `UpdatesArchiveClient.tsx` | Full searchable, category-filterable archive page of all published dispatches. |
| `src/app/admin/page.tsx` + `AdminComposer.tsx` | Password-protected Supabase Auth composer: login, create/edit form, photo upload with preview, pin/publish toggles, live card preview, delete with storage cleanup. |

## Validation & Security

- External links validated to allow only `http:` and `https:` protocols.
- Photo uploads validated client-side and via bucket policy to JPEG/PNG/WebP ≤ 5 MB.
- No public signup UI; write access strictly enforced in Postgres & Storage RLS via `public.admin_emails`.
- `*.supabase.co` added to `images.remotePatterns` in `next.config.ts`.
