# Code Standards

Implementation rules for projects built from this admin boilerplate.

---

## Engineering Mindset

- Read the context files and nearby code before implementing.
- Keep scope to one complete, verifiable unit.
- Match existing imports, naming, component structure, and route organization.
- Fix root causes instead of layering workaround code.
- Prefer simple readable code over speculative abstractions.
- Avoid unrelated renames, moves, formatting churn, and broad refactors.
- Preserve exact user-visible wording unless the task asks for copy changes.
- Keep new files under 300 LOC when practical.

---

## TypeScript

- Strict TypeScript is required.
- Prefer explicit interfaces for component props and inferred local types where clear.
- Do not use `any`; use `unknown` and narrow it.
- Validate unknown external input at API and server-action boundaries.
- Keep server-only values out of Client Components.
- Use `const` by default and handle asynchronous failures.
- Use the `@/*` path alias for `src/*`.

---

## Next.js 16

- Use App Router conventions in `src/app`.
- Default to Server Components.
- Add `"use client"` only when client state, effects, browser APIs, event handlers, or client-only libraries require it.
- Keep route handlers focused on one responsibility.
- Use server actions for form mutations when they match existing local patterns.
- Keep app shell behavior centralized in `src/app/layout.tsx` and layout components.
- Dynamic request APIs use the asynchronous API shape required by Next.js 16.
- Navigation arrays belong in `src/components/layout/sidebar.config.ts`.

---

## File and Folder Naming

- Route folders: kebab-case.
- React component files: PascalCase.
- Utility and service files: follow the existing local camelCase or established naming pattern.
- API route files: `route.ts`.
- Keep one primary component per component file where practical.
- Do not add barrel exports unless the local directory already uses them.

---

## Component Structure and Layering

- Check `context/ui-registry.md` and `src/components/common` first.
- Pages and app-facing modules should not import from `@/components/ui/*`.
- Base primitives may be imported by `src/components/common/*`, `src/components/ui/*`, and low-level layout chrome when necessary.
- If no common wrapper exists, create a small one and use it.
- Use `Heading` for headings.
- Use `cn` from `@/lib/utils`.
- Default exports are acceptable where Next.js route conventions require them; reusable components should follow the existing local export pattern.

---

## Styling

- Use `src/app/globals.css` tokens and Tailwind token classes.
- Do not hardcode colors, borders, shadows, or radii in new app UI.
- Add or extend tokens when a required reusable visual role is missing.
- Preserve light and dark theme behavior.
- Keep text fitted to its parent across mobile and desktop.

---

## API Routes and Server Logic

- Parse and validate request input before business logic.
- Enforce auth and permissions before protected reads or mutations.
- Use centralized Supabase helpers from `src/lib/supabase`.
- Use `getSupabaseAdminClient` only in server-only code that truly requires elevated access.
- Use `checkOrigin` and `rateLimit` from `src/lib/utils.ts` where appropriate for mutation or upload routes.
- Return predictable response shapes and status codes.
- Log useful server context without exposing secrets or raw internals to users.

---

## Data and Storage

- Database and RLS changes belong in ordered SQL files under `supabase/migrations`.
- Do not bypass RLS casually; prefer policies, RPCs, or deliberately elevated server handlers.
- Metadata belongs in Supabase tables.
- Files and large media belong in Supabase Storage or configured R2 endpoints.
- Never expose service role keys or private credentials to client code.
- Read `context/local-supabase-dev.md` before local migration or auth testing.

---

## Notifications, Confirmations, and Copy

- Use `src/lib/toast.ts` for toast helpers.
- Use `src/lib/messages.ts` for reusable confirmation and shared text.
- Use `UIConfirm` for confirmation dialogs.
- Do not inline duplicate notification or confirmation patterns in pages.
- Never expose raw internal error messages to users.

---

## Dependencies

- Use installed libraries before adding another.
- Check `context/library-docs.md` before changing a third-party integration.
- Do not install a package without a clear requirement and a docs update.
- Prefer framework, native, or existing wrapper functionality when it solves the problem cleanly.

---

## Workflow and Documentation

- Work on one unit at a time.
- Split work that mixes unrelated UI, API, auth, database, or refactor concerns.
- Do not invent undefined product behavior.
- Update architecture, scope, UI, library, standards, and build-plan docs when implementation changes them.
- Update `context/progress-tracker.md` after meaningful application implementation changes.

---

## Protected Areas

Do not modify these unless the task requires it:

- `src/components/ui/*`, except intentional primitive work.
- `supabase/migrations/*`, except database or storage tasks.
- Existing Supabase login/auth flow files, until a dedicated auth task.
- Generated artifacts such as `.next`, `node_modules`, and build output.

---

## Verification

Before finishing a feature unit:

1. Confirm architecture invariants remain intact.
2. Run the narrowest relevant test, lint, build, or browser verification.
3. Update relevant context documents.
4. Record meaningful application progress and decisions in `context/progress-tracker.md`.
