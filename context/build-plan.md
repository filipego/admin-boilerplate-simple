# Build Plan

## Core Principle

Build client projects from this boilerplate incrementally. Keep the starter architecture intact, specialize the context files in place, and deliver one complete, verifiable workflow at a time.

This file is intentionally a boilerplate plan. Replace placeholder sections with project-specific phases after a client project starts.

---

## Boilerplate Delivery Rules

1. Use the existing shell, auth flow, wrappers, tokens, routes, and Supabase boundaries.
2. Keep navigation centralized in `src/components/layout/sidebar.config.ts`.
3. Build UI through `src/components/common` wrappers before reaching for primitives.
4. Keep token changes in `src/app/globals.css` and update the UI context docs in the same work unit.
5. Put database and RLS changes in ordered migrations.
6. Add project-specific product rules to `context/project-overview.md`; do not scatter them across unrelated docs.
7. Verify each unit with the smallest useful test, lint, build, or browser check.

---

## Phase 1 - Boilerplate Foundation

### 01 Application Shell

**Status:** Existing

- Auth-aware root layout.
- Persistent Sidebar and Header for authenticated users.
- Shared layout components.
- Theme provider and toaster.

### 02 Authentication and Profiles

**Status:** Existing

- Supabase login and session behavior.
- Profile scaffolding.
- Roles and permissions infrastructure.
- Profile and user administration starter routes.

### 03 Shared UI System

**Status:** Existing

- Base primitives in `src/components/ui`.
- App-facing wrappers in `src/components/common`.
- Token system in `src/app/globals.css`.
- Shared form, table, chart, feedback, filtering, upload, and modal patterns.

### 04 Supabase and Upload Infrastructure

**Status:** Existing

- Ordered migrations and RLS policies.
- Centralized Supabase clients.
- Supabase Storage avatar support.
- Optional Cloudflare R2 upload routes.
- Local Supabase workflow.

---

## Phase 2 - New Project Setup

Use this phase when a new project is created from the boilerplate.

1. Replace placeholder product content in `context/project-overview.md`.
2. Confirm the route map and navigation labels.
3. Decide which starter pages stay, change, or become placeholders.
4. Add project-specific data model requirements.
5. Update `context/build-plan.md` with project phases.
6. Update `context/progress-tracker.md` with the new current goal.
7. Keep the UI token docs synchronized with any global style changes.

---

## Phase 3 - Feature Delivery Template

For each feature:

1. Confirm route, user role, data source, and permissions.
2. Confirm success, loading, empty, error, and permission states.
3. Build with existing wrappers and tokens.
4. Add server behavior through existing Supabase boundaries.
5. Add tests or focused verification where practical.
6. Verify responsive layout and dark mode when UI changes.
7. Update relevant context files.

---

## Recommended Starter Cleanup Items

These are optional follow-up tasks for the boilerplate itself:

- Resolve existing lint warnings from direct `@/components/ui/*` imports in pages.
- Add a dedicated `typecheck` script because `next.config.ts` currently ignores TypeScript build errors during `next build`.
- Decide whether optional R2 upload endpoints should remain in the base starter or move to an add-on recipe.
- Decide whether `ThemeTokensPanel` belongs in the reusable Users area or should be removed before publishing the boilerplate.

---

## Feature Delivery Checklist

Before finishing a feature:

- [ ] Route and navigation changes are intentional.
- [ ] UI uses common wrappers and documented tokens.
- [ ] Supabase access uses centralized helpers.
- [ ] Auth and permissions are enforced where needed.
- [ ] Loading, empty, error, and success states are handled.
- [ ] Relevant context docs are updated in place.
- [ ] Verification command has been run or skipped with a documented reason.
