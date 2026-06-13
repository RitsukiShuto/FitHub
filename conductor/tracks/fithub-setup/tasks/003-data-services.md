# 003 — Core Data Services

## Context files (read for understanding — do not modify)
- conductor/tracks/fithub-setup/design.md — architectural approach
- conductor/tracks/fithub-setup/tasks/002-supabase-schema.md — schema reference

## Reference files (STRICT STYLE MATCH)
- AGENTS.md — tech stack

## Required Skills
- (None)

## Files to create/modify (suggested)
- src/lib/services/project.ts — create (Project CRUD & Goal tracking)
- src/lib/services/commit.ts — create (Commit logging & Exercise validation)
- src/types/index.ts — create (Shared TS interfaces)

## Description
Implement the business logic layer for Projects and Commits. This includes functions to create projects, calculate progress towards goals, and record workout sessions (commits). Validation must reject invalid exercise logs (negative weights/reps) as per scope.

## Acceptance
- [ ] Project service can create and retrieve projects.
- [ ] Commit service can record a session with multiple exercises.
- [ ] Negative weights/reps are rejected with an error message.
- [ ] Project progress is calculated based on session commits.

## Needs tests
yes | tool = Vitest, location = src/lib/services/__tests__

---

## Implementation log (filled by dev after successful commit)
- Commit: <hash> — <subject>
- Files modified:
  - path/to/file.ext (created | modified)
- Tests added: <count> (<tool>) | none required
- Notes: <surprises, follow-ups, or any file touched outside the suggested list with reason>
