# 004 — Workout Log & Performance Hints

## Context files (read for understanding — do not modify)
- src/lib/services/commit.ts — workout logging logic.
- src/types/index.ts — data models.

## Reference files (STRICT STYLE MATCH)
- src/lib/services/commit.ts — implementation pattern for commits.

## Required Skills
- /writing-skill

## Files to create/modify (suggested)
- src/app/commit/page.tsx — create (workout log form)
- src/lib/services/commit.ts — modify (add previous performance fetching)

## Description
Implement the workout log page at /commit. It should allow selecting a project, adding/deleting exercise blocks dynamically, and entering sets (weight, reps).
Feature: "previous performance hints" should appear for an exercise (e.g., "Prev: 80kg x 8") by fetching the last commit's data for that exercise. Include a commit message textarea.

## Acceptance
- [ ] Users can add multiple exercises to a single commit.
- [ ] Exercise blocks can be added or removed dynamically.
- [ ] Previous performance hints are displayed when an exercise name matches historical data.
- [ ] Successfully saves the workout and exercise sets to Supabase.

## Needs tests
yes | tool = vitest, location = src/lib/services/__tests__/commit.test.ts

---

## Implementation log (filled by dev after successful commit)
- Commit: 2720d8d5617d1375fb577a3407ba164d5f163938 — feat(screen-specs): implement workout log and performance hints
- Files modified:
  - src/app/(dashboard)/commit/page.tsx (created)
  - src/lib/services/commit.ts (modified)
  - src/lib/services/__tests__/commit.test.ts (modified)
  - src/lib/services/ai.ts (modified)
- Tests added: 7 (vitest) | none required
- Context & Reference files read:
  - src/lib/services/commit.ts
  - src/types/index.ts
  - src/lib/services/commit.ts (reference)
- Notes: Fixed missing Exercise type import in commit.ts and implicit any errors in ai.ts to resolve build failures.