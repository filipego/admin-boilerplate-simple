# Local Supabase Development

Use this workflow to test auth, database, storage, and permission changes before applying anything to a remote Supabase project.

---

## Prerequisites

1. Docker Desktop is installed and running.
2. Project dependencies are installed with `npm install`.
3. Supabase CLI is available through the project dev dependency.
4. Remote link commands require a Supabase account with access to the target project.

---

## Commands

```bash
npm run supabase:login
npm run supabase:link
npm run supabase:start
npm run supabase:status
```

For non-interactive linking, pass the project ref without committing it:

```bash
npm run supabase:link -- --project-ref your-project-ref
```

`supabase:status` prints local environment values. Copy those values into `.env.local` when testing locally. Use `supabase/local.env.example` as the template.

After changing migrations, reset the local database:

```bash
npm run supabase:reset
```

Then run the app:

```bash
npm run dev:local
```

---

## Local Environment Template

`supabase/local.env.example` documents the local values expected by the app:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `ADMIN_EMAILS`

Optional R2 uploads require additional uncommitted env vars in `.env.local`:

- `R2_ACCOUNT_ID`
- `R2_ACCESS_KEY_ID`
- `R2_SECRET_ACCESS_KEY`
- `R2_BUCKET_NAME`
- `R2_PUBLIC_URL`

---

## Data Safety

- Do not commit real project refs, anon keys, service-role keys, or R2 credentials.
- Do not commit database dumps that include auth users, identities, password hashes, refresh tokens, sessions, MFA, OAuth, SSO, SAML, or WebAuthn data.
- Store any local snapshots in ignored paths such as `supabase/.snapshots/`.

---

## Current Boilerplate State

- Supabase config exists at `supabase/config.toml`.
- Migrations define profiles, roles, permissions, profile RLS hardening, and avatar storage policies.
- Supabase CLI is a dev dependency and is invoked through npm scripts or `npm exec supabase`.
- No remote project ref is committed in the boilerplate.
