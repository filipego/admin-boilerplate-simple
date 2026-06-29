# Progress Tracker

Update this file after every meaningful application implementation change. Documentation-only maintenance should be noted only when it changes how future work should proceed.

---

## Current Status

**Phase:** Boilerplate cleanup and context alignment

**Last completed:** Context files restored to the desired structure and updated in place to describe this reusable admin boilerplate.

**Next:** Use this boilerplate as the base for a fresh project/repository, then specialize product context in place.

---

## Progress

### Boilerplate Foundation

- [x] Next.js App Router shell exists.
- [x] Supabase auth/profile/permission scaffolding exists.
- [x] Shared UI primitives and common wrappers exist.
- [x] Global token system exists in `src/app/globals.css`.
- [x] Starter routes exist for dashboard, examples, users, reports, and profile.
- [x] Upload patterns exist for avatars and optional generic file uploads.
- [x] Runtime style editor feature removed from active code.
- [x] Editor/agent local config folders removed for a cleaner starter.
- [x] Existing Git metadata removed so a fresh repository can be initialized.

### Context Alignment

- [x] `project-overview.md` describes the reusable boilerplate instead of a client product.
- [x] `architecture.md` matches current folders, stack, routes, auth, and storage.
- [x] `ui-tokens.md` matches current `src/app/globals.css`.
- [x] `ui-rules.md` describes current wrapper and token rules.
- [x] `ui-registry.md` lists existing reusable common components.
- [x] `code-standards.md` matches current aliases and project structure.
- [x] `build-plan.md` is a reusable starter plan.
- [x] Supabase docs no longer include client-specific project refs or demo accounts.

### Package Maintenance

- [x] Runtime and dev packages updated to current stable-compatible versions.
- [x] ESLint held on `9.39.4` because ESLint `10.6.0` is not compatible with the current Next ESLint plugin stack.
- [x] Safe `npm audit fix` applied.

---

## In Progress

- None.

---

## Upcoming

- Initialize a fresh Git repository and connect the new GitHub remote when ready.
- Resolve existing lint warnings if the boilerplate should ship with zero warnings.
- Add a `typecheck` script if TypeScript checking should be separate from `next build`.
- Decide whether optional R2 upload routes remain in the base boilerplate.
- Decide whether `ThemeTokensPanel` remains in the Users area or is removed before publishing.

---

## Decisions Made During Build

- The context file structure is part of the desired boilerplate and should be preserved.
- Context files should be edited in place, not removed or collapsed into a different structure.
- `src/app/globals.css` is the source of truth for UI tokens.
- The boilerplate does not include a runtime style editor.
- New projects should replace placeholder product content inside the existing context files.

---

## Open Questions

- Should the boilerplate enforce zero lint warnings before initial publication?
- Should optional R2 upload support stay installed by default?
- Should `ThemeTokensPanel` be kept as a lightweight runtime demo control or removed?
