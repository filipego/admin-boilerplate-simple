# Supabase Snapshot

This file describes the committed Supabase schema state for the boilerplate. It is not a snapshot of a specific client project or production database.

---

## Committed Sources

- `supabase/config.toml` - local Supabase project configuration.
- `supabase/seed.sql` - seed source if used by local resets.
- `supabase/migrations/0001_init.sql` - initial profiles/auth helper setup.
- `supabase/migrations/0002_profile_roles_and_storage.sql` - profile roles and avatar storage policies.
- `supabase/migrations/0003_permissions.sql` - permissions and role-permission scaffolding.
- `supabase/migrations/0004_profiles_admin_select.sql` - older admin select policy retained in migration history.
- `supabase/migrations/0005_profiles_insert_own.sql` - own-profile insert policy.
- `supabase/migrations/0006_profiles_fix_rls_recursion.sql` - hardened profile RLS recursion fix.
- `supabase/migrations/20260531143317_harden_auth_profile_roles.sql` - additional profile role/auth hardening.

---

## Runtime Tables and Concepts

- `public.profiles` stores profile identity, username, avatar URL, and role fields.
- `public.permissions` stores permission keys.
- `public.role_permissions` maps roles to permission keys.
- Supabase Storage contains an `avatars` bucket with policies defined by migrations.

---

## Access Expectations

- Browser and server clients use anon credentials and respect RLS.
- Admin-only server logic uses `SUPABASE_SERVICE_ROLE_KEY` through `getSupabaseAdminClient`.
- Permission checks should prefer existing role and role-permission helpers instead of ad hoc table reads in pages.

---

## Snapshot Rules

- Do not commit remote data dumps.
- Do not commit auth user dumps, password hashes, refresh tokens, sessions, OAuth, MFA, SSO, SAML, or WebAuthn data.
- If a project needs production-like local data, place ignored SQL under `supabase/.snapshots/` and document restore commands in project-specific notes.

---

## Project-Specific Section

Fill this in only after a new Supabase project is linked:

```text
Project ref:
Region:
Applied migration range:
Verified date:
Notes:
```
