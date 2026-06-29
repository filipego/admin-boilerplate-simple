# Library Docs

Project-specific rules for the main third-party libraries used by this boilerplate. Read the relevant section before changing an integration.

---

## Before Using Any Library

1. Inspect the installed version in `package.json`.
2. Prefer existing wrappers and helper APIs over generic examples.
3. Check official docs for fast-moving libraries.
4. Update this file when adding a new integration or project-wide usage rule.

Do not rely on stale API memory for fast-moving libraries.

---

## Next.js and React

- Installed versions: Next.js `16.2.9`, React `19.2.7`, React DOM `19.2.7`.
- Use App Router only.
- Default to Server Components.
- Keep route and layout concerns in `src/app`.
- Use the asynchronous Next.js 16 request API shape.
- `next.config.ts` currently ignores TypeScript build errors, so add a separate typecheck workflow if needed.

---

## Supabase

### Centralized Clients

| Helper | Context |
| --- | --- |
| `getSupabaseBrowserClient` | Browser singleton |
| `getSupabaseServerClient` | Server reads without cookie writes |
| `getSupabaseServerClientWritable` | Server actions or route handlers that may set cookies |
| `getSupabaseAdminClient` | Server-only elevated access |

Rules:

- Never expose `SUPABASE_SERVICE_ROLE_KEY` to client code.
- Prefer RLS-aware access and existing permission helpers.
- Use the admin client only when elevated access is justified.
- Put schema, RLS, permission, and storage policy changes in ordered migrations.
- Read `context/local-supabase-dev.md` and `context/supabase-snapshot.md` before Supabase work.

### Local Commands

```bash
npm run supabase:start
npm run supabase:status
npm run supabase:reset
npm run dev:local
```

---

## Tailwind CSS v4

- Installed version: Tailwind CSS `4.3.2`.
- Tokens live in `src/app/globals.css`.
- `@theme inline` maps CSS variables to utilities.
- Do not create a separate color system in a Tailwind config.
- Use token utilities and `cn` from `@/lib/utils`.
- Preserve dark-theme token definitions.

---

## Radix / shadcn-style Primitives

- The project uses the unified `radix-ui` package.
- Base primitives live in `src/components/ui`.
- Pages should use `src/components/common` wrappers.
- Check `context/ui-registry.md` before adding or composing primitives.

---

## React Hook Form and Zod

- Use shared `src/components/common/form/Form.tsx` and `Fields.tsx` patterns.
- Use Zod for external input and form validation where it matches existing patterns.
- Keep labels, helper text, invalid states, and submission feedback consistent.

---

## TanStack Table

- Use `src/components/common/DataTable.tsx`.
- Reuse its sorting, empty-state, and optional export behavior.
- Do not rebuild table primitives or sorting behavior in route pages.

---

## Recharts

- Use `src/components/common/Chart.tsx`.
- Use `--chart-1` through `--chart-5`.
- Keep chart rendering and responsive behavior inside existing wrapper patterns.

---

## Sonner

- Use the centralized API in `src/lib/toast.ts`.
- Do not import and call Sonner directly from pages when a shared helper exists.
- Keep messages human-readable and avoid raw error output.

---

## Zustand

- Use for shared UI state only when local React state is insufficient.
- Keep global stores in `src/store`.
- Do not move server data into Zustand without a clear need.

---

## Supabase Storage

- Profile avatar upload patterns use the public `avatars` Supabase Storage bucket.
- Upload through project Supabase helpers and enforce authenticated ownership or admin authorization before storing or updating profile metadata.
- Compress avatar images in the browser before upload where the existing uploader does so.

---

## Cloudflare R2 and AWS S3 Client

- Optional upload routes may use `@aws-sdk/client-s3` for R2-backed file uploads.
- Keep credentials server-only.
- Use configured environment variables from `context/architecture.md`.
- Apply validation and predictable responses.
- Store metadata in Supabase when the application needs to reference uploaded files.

---

## Lucide React

- Use `lucide-react` for application icons.
- Common sizes are `h-4 w-4` and `h-5 w-5`.
- Icon-only actions require accessible labels or tooltips.
- Labeled `UIButton` actions can use a left-leading icon before the label.

---

## Approved Installed Libraries

The approved dependency set is the current `dependencies` and `devDependencies` in `package.json`. Update this file when adding a new integration or introducing a project-wide usage rule.
