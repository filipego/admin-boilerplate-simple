# Architecture

## Stack

| Layer | Technology | Role |
| --- | --- | --- |
| Framework | Next.js 16.2.9 App Router | Server Components, layouts, pages, route handlers, and server actions |
| Language | TypeScript 6.0.3 strict mode | Typed application and route code |
| Runtime UI | React 19.2.7 | Component model and client interactivity |
| Styling | Tailwind CSS 4.3.2 + CSS custom properties | Token-based styling and utilities |
| UI primitives | Radix via `radix-ui` 1.6.0 | Low-level accessible primitives in `src/components/ui` |
| Shared UI | Project wrappers | App-facing components in `src/components/common` |
| Auth and database | Supabase SSR 0.12.0 + Supabase JS 2.108.2 | Auth, profiles, roles, permissions, RLS, and storage |
| Storage | Supabase Storage + optional Cloudflare R2 routes | Avatar and file upload support |
| State | Zustand 5.0.14 | Sidebar/global UI state |
| Forms | React Hook Form 7.80.0 + Zod 4.4.3 | Form state and validation |
| Tables and charts | TanStack Table 8.21.3 + Recharts 3.9.0 | Data grids and dashboard charts |
| Notifications | Sonner 2.0.7 | Toast API through `src/lib/toast.ts` |
| Testing | Vitest 4.1.9 | Utility and guard tests |

---

## Folder Structure

```text
/
├── AGENTS.md
├── context/                       # Required project/agent context files
├── src/
│   ├── app/                       # Routes, layouts, pages, API routes, server actions
│   ├── components/
│   │   ├── common/                # Required app-facing wrappers and reusable UI
│   │   ├── ui/                    # Low-level primitives only
│   │   ├── layout/                # Persistent shell and navigation
│   │   ├── auth/                  # Auth and permission rendering helpers
│   │   ├── providers/             # Theme and toaster provider
│   │   ├── sidebar/               # Sidebar-specific controls
│   │   ├── theme/                 # Theme mode controls
│   │   └── uploader/              # Upload-specific UI helpers
│   ├── data/                      # Starter dashboard data
│   ├── lib/                       # Utilities, services, messages, toast, Supabase clients
│   └── store/                     # Global Zustand stores
├── supabase/
│   ├── migrations/                # Database, RLS, permissions, and storage source of truth
│   └── seed.sql
├── tests/                         # Vitest coverage
└── md/                            # Supplemental planning/reference notes
```

---

## System Boundaries

| Area | Owns | Must Not Own |
| --- | --- | --- |
| `src/app` | Routes, layouts, pages, route handlers, server actions | Base UI primitives or duplicate shared systems |
| `src/components/common` | App-facing wrappers and reusable composition patterns | Route-specific business logic |
| `src/components/ui` | Low-level Radix/shadcn-like primitives | Direct page composition |
| `src/components/layout` | Sidebar, Header, shell, navigation | Feature-specific page behavior |
| `src/components/auth` | Role/permission rendering helpers | Database schema ownership |
| `src/components/uploader` | Upload UI helpers | Storage policy ownership |
| `src/lib` | Shared utilities, clients, messages, toast, compression, permissions | App-facing UI |
| `src/store` | Global client state | Server data source of truth |
| `supabase/migrations` | Database schema, RLS, permissions, storage policies | Runtime UI logic |
| `context` | Agent/project guidance | Generated artifacts or secrets |

---

## Data Flow

### Authenticated App Route

```text
Request to route
  -> RootLayout/AuthShell checks Supabase user
  -> authenticated users receive Sidebar + Header shell
  -> page renders with server/client components as needed
```

### App-Facing UI Composition

```text
Page or route component
  -> src/components/common wrapper
  -> src/components/ui primitive
```

Pages should not skip the common wrapper layer for reusable UI.

### Server Read or Mutation

```text
Server Component, Server Action, or Route Handler
  -> centralized Supabase helper
  -> RLS-aware query or justified admin query
  -> predictable result or JSON response
```

### File Upload

```text
Upload UI
  -> route handler or Supabase client flow
  -> validation and auth checks
  -> Supabase Storage avatar bucket or optional R2 endpoint
  -> profile or metadata update when needed
```

---

## Storage Model

- **Supabase Database:** profiles, roles, permissions, role-permission mappings, helper RPCs, triggers, and RLS policies.
- **Supabase Storage:** public `avatars` bucket and user-scoped storage policies.
- **Cloudflare R2:** optional generic file and avatar upload route support through S3-compatible env vars.
- **Cookies:** Supabase auth cookies and role-related behavior.
- **Client state:** sidebar state and local UI state only.

---

## Authentication and Access

- Current auth uses Supabase through `@supabase/ssr`.
- `getSupabaseServerClient` is for server reads where cookie writes are not required.
- `getSupabaseServerClientWritable` is for server actions or route handlers that may set cookies.
- `getSupabaseBrowserClient` is the browser singleton.
- `getSupabaseAdminClient` uses `SUPABASE_SERVICE_ROLE_KEY` and remains server-only.
- Login supports email or username and may promote emails listed in `ADMIN_EMAILS`.
- Root app shell rendering depends on `supabase.auth.getUser()`.
- Role and permission checks use `src/components/auth/Access.tsx` and `src/lib/permissions.server.ts`.

---

## Environment Variables

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Browser and server Supabase URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Browser-safe Supabase anonymous key |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only elevated Supabase access |
| `ADMIN_EMAILS` | Optional admin auto-promotion list |
| `NEXT_PUBLIC_VERCEL_ENV` | Deployment environment awareness |
| `R2_ACCOUNT_ID` | Optional Cloudflare R2 account |
| `R2_ACCESS_KEY_ID` | Optional R2 access credential |
| `R2_SECRET_ACCESS_KEY` | Optional R2 secret credential |
| `R2_BUCKET_NAME` | Optional R2 bucket |
| `R2_PUBLIC_URL` | Optional R2 public asset URL |

Never hardcode keys, URLs, local paths, project refs, or deployment-specific values.

---

## Invariants

1. Pages and app-facing modules use `src/components/common` wrappers for reusable UI.
2. Do not import from `@/components/ui/*` outside `src/components/common/*`, `src/components/ui/*`, and low-level layout chrome unless intentionally creating a wrapper.
3. Use `Heading` for new or modified headings.
4. Visual decisions belong in `src/app/globals.css` tokens or existing utilities.
5. Supabase service role access stays server-only.
6. Database changes belong in ordered SQL migrations under `supabase/migrations`.
7. Navigation route lists remain centralized in `src/components/layout/sidebar.config.ts`.
8. Avoid parallel systems for auth, navigation, notifications, confirmations, forms, permissions, and base UI.
9. Keep new files under 300 LOC when practical.
10. Next.js dynamic request APIs use the asynchronous API shape required by Next.js 16.
