# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Quiniela Mundialera — Next.js 15 (App Router) + React 19 + TypeScript + Supabase + Stripe. Prediction-league webapp for the 2026 FIFA World Cup.

## Commands

- `npm run dev` — dev server on http://localhost:3000
- `npm run build` — production build (run before declaring lint-clean work done; `next build` also typechecks)
- `npm run lint` — `next lint` (ESLint via `eslint-config-next`)

No test framework, no Prettier/Biome — ESLint is the only style/correctness gate.

## Environment

Local dev requires `.env.local` (copy from `.env.example`). All `NEXT_PUBLIC_*` vars ship to the browser; everything else (notably `SUPABASE_SERVICE_ROLE_KEY` and `STRIPE_SECRET_KEY`) is server-only.

**Never** read `SUPABASE_SERVICE_ROLE_KEY` from a client component, a `"use client"` file, or any code path that can be imported by one. The admin Supabase client belongs in `lib/` server-only modules and API route handlers only.

## Supabase

- Schema lives in `supabase/migrations/` numbered `NNN_description.sql`. Add new migrations as the next number; don't edit applied ones.
- Apply migrations either via Supabase CLI (`supabase db push` against the linked project) or by pasting the SQL into the Supabase dashboard SQL Editor — both paths are in use.
- RLS is enabled on all tables. New tables need policies before they're usable from the client.
- A DB trigger locks predictions 5 minutes before kickoff. Any prediction-write code must assume writes can be rejected by the trigger — surface that to the user, don't swallow it.

## Stripe

- Webhook handler is `app/api/webhooks/stripe/route.ts`. Signature is verified with `STRIPE_WEBHOOK_SECRET`.
- To test webhooks locally: `stripe listen --forward-to localhost:3000/api/webhooks/stripe` — use the `whsec_…` it prints as `STRIPE_WEBHOOK_SECRET` in `.env.local` for that session.

## Admin

Admin routes are gated by membership in the `ADMIN_EMAILS` env var (comma-separated), not by a DB role. When adding admin-only code, check against that list — don't invent a `role` column.

## Conventions

- UI: shadcn/ui components in `components/ui/`. Don't hand-write Radix primitives — add via shadcn pattern. Dark glassmorphism theme is intentional.
- Path alias: `@/*` resolves to repo root (per `tsconfig.json`).
- Spanish is the UI language; user-facing strings stay in Spanish.

## Gotchas

- **Not a git repo yet.** No `.git/` directory. `git status` will fail until `git init` is run.
- `npm run lint` only catches lint issues. `npm run build` is what catches TypeScript errors — run it before claiming a TS-touching change works.
