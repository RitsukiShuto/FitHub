# 002 — Supabase Schema & Auth

## Context files (read for understanding — do not modify)
- conductor/tracks/fithub-setup/design.md — database design details

## Reference files (STRICT STYLE MATCH)
- AGENTS.md — tech stack details

## Required Skills
- (None)

## Files to create/modify (suggested)
- supabase/migrations/20240101000000_init_schema.sql — create (Postgres tables)
- src/lib/supabase.ts — create (Client initialization)
- .env.example — create (Supabase URL/Key placeholders)

## Description
Set up the Supabase database schema and the client-side infrastructure. Tables to include: `profiles` (for users), `projects` (goals), `commits` (workout sessions), and `exercises` (logs per commit). Configure Supabase Auth for user management.

## Acceptance
- [ ] Schema is applied to the database (or verified in migration file).
- [ ] `src/lib/supabase.ts` correctly initializes the client.
- [ ] Profiles table has RLS (Row Level Security) enabled.

## Needs tests
no

---

## Implementation log (filled by dev after successful commit)
- Commit: 20ceddc — feat(fithub-setup): set up supabase schema and client
- Files modified:
  - .env.example (created)
  - package-lock.json (modified)
  - package.json (modified)
  - src/lib/supabase.ts (created)
  - supabase/migrations/20240101000000_init_schema.sql (created)
- Tests added: none required
- Context & Reference files read:
  - conductor/tracks/fithub-setup/design.md
  - AGENTS.md
- Notes: Added @supabase/supabase-js dependency to package.json as it was missing but required for the supabase client initialization.
