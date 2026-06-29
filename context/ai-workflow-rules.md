# AI Workflow Rules

## Approach

Build this boilerplate incrementally and conservatively. Read the context files before meaningful implementation work, preserve established patterns, and keep documentation synchronized with architecture, package, UI token, auth, storage, or workflow changes.

## Standard Start

Before editing, identify:

1. The user's goal in one sentence.
2. The active files or subsystems you expect to touch.
3. The verification command that will prove the change, when practical.

## Reasoning Effort

- **Low effort**: one-line fixes, imports, small copy changes, or minor style adjustments.
- **Medium effort**: default for multi-file tasks, docs updates, package updates, component composition, or API route changes.
- **High effort**: auth rewrites, migrations, security-sensitive changes, broad refactors, or debugging failures across layers.

## Scoping Rules

- Work on one feature unit at a time.
- Prefer small, verifiable increments over speculative rewrites.
- Only edit files and directories required by the task and current context.
- Do not combine unrelated UI, API, auth, database, and documentation changes unless the user explicitly asks for that combined maintenance work.
- If uncertain, choose the most reasonable assumption and record it in `context/progress-tracker.md`.

## When to Split Work

Split an implementation step if it combines:

- UI changes and database/auth changes.
- Multiple unrelated API routes.
- Component system changes and feature behavior changes.
- Existing technical debt refactors and new product behavior.
- Supabase login/security changes with unrelated dashboard work.

## Handling Missing Requirements

- Do not invent product behavior not defined by the task or context files.
- Preserve existing user-visible copy unless copy changes are requested.
- If a requirement cannot be resolved safely, document the open question before continuing.

## Protected Files and Areas

Do not modify these unless directly required:

- `src/components/ui/*`, except when intentionally adding or adjusting base primitives.
- `supabase/migrations/*`, except for database or storage tasks.
- Existing Supabase login/auth flow files, until a dedicated auth task asks for changes.
- Generated or framework artifacts such as `.next`, `node_modules`, and build info files.

## Keeping Docs in Sync

Update the relevant context file whenever implementation changes:

- Stack or direct package versions.
- System architecture or folder boundaries.
- Auth, permissions, database, storage, or environment-variable assumptions.
- UI wrapper rules, tokens, utilities, or layout conventions.
- Code standards or workflow rules.
- Current progress, known technical debt, open questions, or next steps.

Update `context/progress-tracker.md` after each meaningful implementation change.

## Verification

Use the smallest useful command while iterating, then run broader checks before completion when practical:

- `npm test`
- `npm run lint`
- `npm run build`
- Targeted `rg` checks for removed or forbidden references
- `npm outdated` / `npm ls` after package maintenance

Document skipped verification and the reason in the final response and, when important, in `context/progress-tracker.md`.
