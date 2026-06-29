# Architecture Context

## Stack

| Layer | Technology | Role |
| --- | --- | --- |
| Framework | Next.js 16.2.9 App Router | Server components, layouts, pages, route handlers, server actions, and builds |
| Runtime UI | React 19.2.7 + React DOM 19.2.7 | Component model and client interactivity |
| Language | TypeScript 6.0.3 strict mode | Typed app, route, and component code |
| Styling | Tailwind CSS 4.3.2 + CSS custom properties | Token-driven styling and utility classes |
| UI primitives | Radix via `radix-ui` 1.6.0 | Low-level primitives in `src/components/ui` |
| Shared UI | Project wrappers | App-facing components in `src/components/common` |
| Auth/Database | Supabase SSR 0.12.0 + Supabase JS 2.108.2 | Auth, profiles, roles, permissions, RLS, and storage policies |
| Storage | Supabase Storage + Cloudflare R2-compatible routes | Avatar and file upload support |
| Forms | React Hook Form 7.80.0 + Zod 4.4.3 | Form state and validation |
| Tables/Charts | TanStack Table 8.21.3 + Recharts 3.9.0 | Data grids and dashboard charts |
| State | Zustand 5.0.14 | Sidebar and app state |
| Notifications | Sonner 2.0.7 | Centralized toasts through `src/lib/toast.ts` |
| Tests | Vitest 4.1.9 | Utility and project guard tests |

## System Boundaries

- `src/app` - App Router pages, layouts, route handlers, and server actions.
- `src/components/common` - reusable app-facing UI wrappers and dashboard building blocks.
- `src/components/ui` - low-level primitives only.
- `src/components/layout` - Sidebar, Header, navigation config, and layout helpers.
- `src/components/providers` - cross-app providers such as theme and toaster setup.
- `src/components/auth` - client-side role rendering helpers.
- `src/components/uploader` - upload-specific UI helpers.
- `src/lib` - utilities, toast/message helpers, permissions, compression helpers, and Supabase clients.
- `src/store` - global Zustand stores.
- `src/data` - local starter/demo data.
- `supabase/migrations` - database schema, RLS policies, roles, permissions, and storage policy source of truth.
- `tests` - Vitest coverage and guard tests.
- `md` - archived and supplemental planning/reference documents.
- `context` - source-of-truth working context for future agents.

## Storage Model

- **Supabase Database**: `profiles`, `permissions`, `role_permissions`, helper RPCs, triggers, and RLS policies.
- **Supabase Storage**: `avatars` bucket and avatar storage policies from migrations.
- **Cloudflare R2**: optional upload routes backed by S3-compatible client configuration.
- **Cookies**: Supabase auth cookies and current role cookie behavior.
- **Local state**: Sidebar state is stored through `src/store/sidebar.ts`.

## Auth and Access Model

- `getSupabaseServerClient` is for server reads where cookie writes are not needed.
- `getSupabaseServerClientWritable` is for server actions or route handlers that may set cookies.
- `getSupabaseBrowserClient` is the browser singleton.
- `getSupabaseAdminClient` uses `SUPABASE_SERVICE_ROLE_KEY` and must remain server-only.
- Login supports email or username and can promote users listed in `ADMIN_EMAILS`.
- `src/app/layout.tsx` checks `supabase.auth.getUser()` and renders the shell only for authenticated users.
- Use `src/components/auth/Access.tsx` for client role gates.
- Use `src/lib/permissions.server.ts` for server-side permission checks.

## Environment Variables

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `ADMIN_EMAILS`
- `NEXT_PUBLIC_VERCEL_ENV`
- `R2_ACCOUNT_ID`
- `R2_ACCESS_KEY_ID`
- `R2_SECRET_ACCESS_KEY`
- `R2_BUCKET_NAME`
- `R2_PUBLIC_URL`

Use env vars and existing helpers. Do not hardcode keys, URLs, local paths, project refs, bucket credentials, or deployment-specific values.

## Invariants

1. Pages and app-facing modules should go through `src/components/common` wrappers for reusable UI.
2. Do not import from `@/components/ui/*` outside `src/components/common/*`, `src/components/ui/*`, or low-level layout chrome unless intentionally creating a wrapper.
3. Use `Heading` for new or modified headings.
4. Visual decisions belong in `src/app/globals.css` tokens or documented utilities.
5. Supabase service-role access must stay server-only.
6. Database and RLS changes belong in ordered SQL migrations under `supabase/migrations`.
7. Navigation belongs in `src/components/layout/sidebar.config.ts`.
8. Avoid parallel systems for auth, navigation, notifications, confirmations, forms, permissions, or base UI.
9. Keep new files under 300 LOC when practical.
10. Current auth is starter infrastructure; do not rewrite it without an explicit auth task.
11. Next.js dynamic request APIs must use async APIs such as `await cookies()`.
