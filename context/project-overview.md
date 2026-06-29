# Admin Boilerplate

## Overview

Admin Boilerplate is a reusable Studio In The Box starter for authenticated dashboards, admin panels, and internal tools. It provides a Next.js App Router shell, Supabase-backed auth/profile/permission scaffolding, a token-driven UI system, shared app-facing components, upload patterns, dashboard examples, and local verification tests.

## Goals

1. Provide a fast starting point for admin and dashboard applications.
2. Keep UI implementation consistent through shared wrappers in `src/components/common`.
3. Centralize visual decisions in `src/app/globals.css` tokens.
4. Keep auth, database, storage, routing, and UI boundaries obvious for future projects.
5. Allow client-specific customization without creating duplicate component, auth, toast, or navigation systems.

## Core Flow

1. Unauthenticated users reach `/login` or another route and see children without the app shell.
2. Login uses Supabase auth and supports email or username resolution.
3. Profile creation/repair runs through the existing login action and `ensure-profile` route.
4. Authenticated users see the persistent shell with desktop Sidebar and Header.
5. Users navigate through Overview, Examples, Users, Reports / Analytics, and Profile.
6. Admin-oriented work uses profile roles and role-permission records where implemented.

## Active Features

### App Shell

- `src/app/layout.tsx` uses a server `AuthShell` to render Sidebar/Header only for signed-in users.
- `src/components/providers/ThemeProvider.tsx` configures `next-themes` and the global Sonner toaster.
- Navigation is configured in `src/components/layout/sidebar.config.ts`.

### UI Toolkit

- Base primitives live in `src/components/ui`.
- App-facing wrappers live in `src/components/common`.
- New pages and feature surfaces should use common wrappers before reaching for base primitives.
- `Heading` is the heading abstraction for new or modified UI.

### Auth, Profiles, and Permissions

- Supabase clients are centralized in `src/lib/supabase`.
- `src/app/login/actions.ts` handles login and profile upsert behavior.
- `src/components/auth/Access.tsx` provides client-side role gates.
- `src/lib/permissions.server.ts` provides server-side role-permission checks through the service-role client.
- Database schema, RLS, storage policies, roles, and permissions live in `supabase/migrations`.

### Uploads and Media

- Supabase Storage supports avatar storage through migrations and profile flows.
- Cloudflare R2-compatible upload endpoints exist at `/api/upload-file` and `/api/upload-avatar`.
- Image remote hosts are allowlisted in `next.config.ts`.

### Examples and Starter Screens

- `/dashboard` shows starter dashboard data from `src/data/dashboard.ts`.
- `/examples` showcases reusable UI patterns.
- `/users` and nested user routes provide user management scaffolding.
- `/reports` and `/profile` provide starter pages for common admin app areas.

## Out of Scope

- Rewriting the existing Supabase auth flow unless explicitly requested.
- Adding a runtime style editor.
- Replacing the base UI primitive layer.
- Introducing a second navigation, notification, auth, form, or permission system.
- Broad refactors of existing warnings or technical debt unless directly assigned.

## Success Criteria

1. Future project work starts from documented stack, boundaries, env vars, and UI tokens.
2. New UI reuses `src/components/common` wrappers or creates a wrapper before importing primitives.
3. Visual changes use `src/app/globals.css` tokens and documented utility classes.
4. Supabase work stays in migrations, centralized clients, route handlers, or server actions.
5. Package and context documentation stays current when meaningful implementation changes happen.
