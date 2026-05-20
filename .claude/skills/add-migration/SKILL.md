---
name: add-migration
description: Create and apply a new Supabase SQL migration for this project. Use when the user wants to add a table, column, RLS policy, trigger, or any other schema change.
---

# Adding a Supabase migration

Migrations live in `supabase/migrations/` and are numbered `NNN_description.sql`. Never edit a migration that has already been applied — add a new one.

## 1. Pick the next number

List existing migrations and use the next integer, zero-padded to 3 digits:

```
ls supabase/migrations/
```

If the latest is `004_*.sql`, the next is `005_*.sql`.

## 2. Write the migration

Create `supabase/migrations/<NNN>_<short_snake_case>.sql`. Conventions:

- Idempotent where reasonable: `create table if not exists`, `add column if not exists` (Postgres 16+), `drop … if exists`.
- For every new table: enable RLS and add policies in the same file. A table without RLS policies is unreachable from the anon/auth client.
  ```sql
  alter table public.<name> enable row level security;
  create policy "<descriptive name>" on public.<name>
    for select using (auth.uid() = user_id);
  ```
- For data backfills, wrap in a transaction and gate on existence.
- Schema-qualify (`public.foo`) to avoid surprises.

## 3. Apply the migration

Two paths are in use in this project — confirm with the user which one if it's not obvious from context:

**A. Supabase CLI** (preferred when the project is linked):
```
supabase db push
```

**B. SQL Editor paste** (when CLI isn't set up locally, or for one-off remote application): open the Supabase dashboard → SQL Editor → paste the migration body → Run. Then confirm tables/columns appear in the Table Editor.

## 4. Verify

- Run `npm run build` — if any TypeScript types in `lib/types.ts` (or wherever DB types are declared) refer to the old shape, the build will catch it.
- If you added a trigger or function, query it directly in SQL Editor to confirm it exists.

## 5. Don't forget

- Update any TypeScript types that mirror the schema.
- If the migration touches the `matches`, `predictions`, or `users` tables, re-check the prediction-lock trigger and points-calculation logic — both depend on those tables.
