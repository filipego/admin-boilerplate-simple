# Progress Tracker

Update this file after every meaningful implementation change.

## Current Phase

- Complete: boilerplate cleanup and context alignment.

## Current Goal

- Maintain the admin boilerplate as a reusable starter with current stable-compatible packages and accurate context documentation.

## Completed

- Removed the previous runtime style editor feature module, API route, layout provider, CSS hooks, env flag, package dependency, and old docs.
- Added `tests/themeTweakerRemoved.test.ts` to guard against reintroducing active runtime style editor files, references, or dependencies.
- Updated direct runtime packages to npm stable `latest` tags where compatible.
- Updated dev packages to npm stable `latest` tags where compatible.
- Held ESLint on the newest compatible stable major (`9.39.4`) because ESLint `10.6.0` crashes with the current `eslint-config-next@16.2.9` plugin stack.
- Rewrote `context/` files so they describe this boilerplate rather than a copied project context.
- Applied the safe `npm audit fix`; remaining audit findings are moderate issues in Next's nested `postcss`, where npm only offers a breaking downgrade.

## In Progress

- None.

## Upcoming

- Address existing lint warnings in app pages/components when that cleanup is requested.
- Consider adding a dedicated `typecheck` script because `next.config.ts` currently ignores TypeScript build errors.
- Consider removing direct `@/components/ui/*` imports from pages to satisfy the documented wrapper rule.

## Open Questions

- Should this boilerplate keep Cloudflare R2 upload endpoints by default, or should R2 be optional documentation plus add-on code?
- Should `ThemeTokensPanel` remain as a runtime-only user management helper, or should token editing be removed from the starter UI entirely?

## Architecture Decisions

- The boilerplate does not include a runtime style editor.
- UI customization belongs in `src/app/globals.css` tokens and common wrappers.
- Package versions should target stable releases, but compatibility with the active Next/tooling stack takes precedence over blindly installing an incompatible major.

## Session Notes

- Use `npm outdated` to check direct package freshness.
- Use `npm ls eslint eslint-config-next` after ESLint updates because npm `latest` can be ahead of Next's plugin compatibility.
- Run `npm test`, `npm run lint`, and `npm run build` before handing off package or context changes.
