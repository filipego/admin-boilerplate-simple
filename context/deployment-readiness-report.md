# Deployment Readiness Report

This file is a reusable deployment checklist for projects created from the admin boilerplate. It must not contain client-specific project refs, production URLs, demo credentials, or organization names until a new project intentionally fills them in.

---

## Current Boilerplate Status

- Framework: Next.js App Router.
- Auth/database: Supabase scaffolded, but no production project is committed.
- Storage: Supabase avatar bucket migrations plus optional R2 upload env vars.
- Deployment target: Vercel-compatible Next.js app.
- Git metadata: removed so a fresh repository can be initialized.

---

## Required Environment Variables

Set these in the deployment provider. Do not commit real values.

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Yes | Browser/server Supabase URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes | Browser-safe Supabase anonymous key |
| `SUPABASE_SERVICE_ROLE_KEY` | Yes for admin routes | Server-only elevated Supabase access |
| `ADMIN_EMAILS` | Optional | Comma-separated admin auto-promotion emails |
| `NEXT_PUBLIC_VERCEL_ENV` | Optional | Deployment environment awareness |
| `R2_ACCOUNT_ID` | Optional | R2 account for generic upload routes |
| `R2_ACCESS_KEY_ID` | Optional | R2 access credential |
| `R2_SECRET_ACCESS_KEY` | Optional | R2 secret credential |
| `R2_BUCKET_NAME` | Optional | R2 bucket |
| `R2_PUBLIC_URL` | Optional | R2 public asset URL |

---

## Supabase Checklist

- [ ] Create or select the project-specific Supabase project.
- [ ] Apply committed migrations from `supabase/migrations`.
- [ ] Confirm RLS is enabled where expected.
- [ ] Confirm `profiles`, `permissions`, and `role_permissions` behavior.
- [ ] Confirm avatar storage bucket and policies.
- [ ] Confirm service-role key is only configured server-side.
- [ ] Enable Supabase Auth security settings required by the client project.

---

## Vercel Checklist

- [ ] Create the Vercel project.
- [ ] Configure all required environment variables.
- [ ] Confirm Node version satisfies current package engine requirements.
- [ ] Run `npm run build` locally before first deploy.
- [ ] Deploy.
- [ ] Smoke-test login, dashboard, users, profile, reports, examples, and uploads.
- [ ] Check browser console and server logs.

---

## Pre-Deployment Verification

Run these locally before deployment:

```bash
npm test
npm run lint
npm run build
npm audit --audit-level=high
```

Known current state:

- `npm run lint` exits successfully but reports existing warnings.
- `next.config.ts` currently skips TypeScript validation during build, so add a `typecheck` script if strict CI is required.
- `npm audit --audit-level=high` passes; moderate advisories may remain from framework transitive dependencies.

---

## Readiness Decision Template

Use this section for a client project:

```text
Decision: Ready / Not Ready
Date:
Project:
Blocking Issues:
Non-Blocking Issues:
Verified By:
```
