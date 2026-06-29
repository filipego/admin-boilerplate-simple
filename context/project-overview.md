# Project Overview

## About This Boilerplate

This repository is a reusable Studio In The Box admin boilerplate for new client projects. It provides an authenticated Next.js application shell, Supabase auth/profile/permission scaffolding, shared UI wrappers, token-driven styling, upload examples, dashboard examples, and context documents that future projects can specialize.

This is not tied to a specific client product. Product-specific names, tenants, demo accounts, operational metrics, and domain workflows should be added only after a new project is created from the boilerplate.

---

## Boilerplate Promise

The boilerplate gives new admin applications a consistent foundation:

- Auth-aware shell with Sidebar and Header.
- Supabase-backed login, profiles, roles, permissions, and storage policies.
- A wrapper-first UI system built on common components and low-level primitives.
- Global CSS tokens for color, radius, shadows, typography, semantic statuses, sidebar sizing, and chart colors.
- Starter routes for dashboard, examples, users, reports, and profile.
- Upload patterns for Supabase Storage avatars and optional Cloudflare R2 file uploads.
- Context files that guide future agents without requiring project-specific rewrites.

---

## Current Routes

| Route | Purpose |
| --- | --- |
| `/` | Entry route for the starter app |
| `/login` | Supabase email/username login |
| `/dashboard` | Starter dashboard overview |
| `/examples` | UI and component examples |
| `/users` | User administration scaffold |
| `/users/new` | User creation scaffold |
| `/users/[id]` | User detail/admin controls scaffold |
| `/reports` | Reports/analytics placeholder |
| `/profile` | Signed-in profile management |

API routes live under `src/app/api` for profile/session helpers, permissions, uploads, username lookup, and user operations.

---

## Existing Foundation

### App Shell

- `src/app/layout.tsx` renders `ThemeProvider` and an auth-aware `AuthShell`.
- Authenticated users see desktop Sidebar and Header.
- Navigation items are centralized in `src/components/layout/sidebar.config.ts`.

### UI System

- Base primitives live in `src/components/ui`.
- App-facing wrappers live in `src/components/common`.
- New UI should use common wrappers first.
- Tokens are defined in `src/app/globals.css` and documented across the `ui-*` context files.

### Auth and Data

- Supabase clients live in `src/lib/supabase`.
- Login and profile flows are already scaffolded.
- Permissions use `permissions` and `role_permissions` tables plus server/client helpers.
- Database and storage source of truth lives in `supabase/migrations`.

### Uploads

- Avatar flows use Supabase Storage patterns.
- Generic file upload routes support optional Cloudflare R2 configuration.

---

## Placeholder Scope for Future Projects

When this boilerplate is copied into a new client project, update this file with:

1. Product name and audience.
2. Primary user roles.
3. Core workflows.
4. Route ownership and navigation changes.
5. Domain-specific data model additions.
6. Any client-specific out-of-scope work.

Do not remove the context file structure. Replace only the content that needs to become project-specific.

---

## Out of Scope for the Base Boilerplate

- Client-specific product workflows.
- Client-specific tenants, seed accounts, fake production data, or deployment refs.
- Runtime theme editor tooling.
- Replacing the shared UI primitive or common wrapper architecture.
- Rewriting Supabase auth unless a project explicitly asks for it.
- Adding new third-party services without documenting them in `context/library-docs.md`.

---

## Success Criteria

- A future project starts with accurate stack, UI, auth, and storage guidance.
- New pages reuse `src/components/common` wrappers.
- Visual changes use `src/app/globals.css` tokens or documented utilities.
- Supabase work stays in migrations, centralized clients, route handlers, or server actions.
- Context files remain present and are updated in place as the project evolves.
