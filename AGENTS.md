<!-- BEGIN:nextjs-agent-rules -->

# This Is Not the Next.js You Know

This project uses Next.js 16. APIs and conventions may differ from training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing Next.js-specific code, and heed deprecation notices.

<!-- END:nextjs-agent-rules -->

## Read Before Anything Else

Read these files in this exact order before implementing or making architectural decisions:

1. `context/project-overview.md`
2. `context/architecture.md`
3. `context/ui-tokens.md`
4. `context/ui-rules.md`
5. `context/ui-registry.md`
6. `context/code-standards.md`
7. `context/library-docs.md`
8. `context/build-plan.md`
9. `context/progress-tracker.md`

Read `context/local-supabase-dev.md` and `context/supabase-snapshot.md` before local Supabase, auth, database, or migration work.

Read `context/deployment-readiness-report.md` before deployment work.

## Rules That Never Change

- Work inside the existing admin boilerplate structure. Do not create parallel systems.
- Follow the layering rule: pages/features -> `src/components/common` wrappers -> `src/components/ui` primitives.
- Do not import from `@/components/ui/*` outside `src/components/common/*` or `src/components/ui/*`.
- Use `Heading` for headings in new or modified UI.
- Use tokens from `src/app/globals.css`; do not hardcode visual values in app-facing components.
- Preserve user-visible copy unless the task explicitly changes it.
- Leave the existing Supabase login/auth flow alone until a task explicitly requests its rewrite.
- Update `context/ui-registry.md` when reusable UI components or established component patterns change.
- Update `context/ui-tokens.md` and `context/ui-rules.md` whenever `src/app/globals.css` tokens or shared interaction patterns change.
- Update `context/progress-tracker.md` after meaningful application implementation changes, not documentation-only maintenance.
- If implementation changes architecture, scope, UI rules, tokens, standards, libraries, or the build plan, update the relevant context file before continuing.

## Development Workflow

1. Scope one feature unit.
2. Check the context files and existing code patterns.
3. Implement the smallest complete change.
4. Verify it with the most relevant lint, test, build, or browser check.
5. Update the relevant context documentation and application progress.

Do not modify generated artifacts such as `.next` or `node_modules`.

## Available Skills

- `/architect` — before any complex feature. Think before building.
- `/imprint` — after any new UI component. Capture patterns.
- `/review` — before demo or when something feels off.
- `/recover` — when something breaks after one failed correction.
- `/remember save` — when a feature spans multiple sessions.
- `/remember restore` — when returning after a multi-session feature.
