# 005 — Dashboard Views (Overview, History, AI)

## Context files (read for understanding — do not modify)
- src/components/Heatmap.tsx — existing heatmap.
- src/app/dashboard/page.tsx — old dashboard logic.

## Reference files (STRICT STYLE MATCH)
- src/components/Heatmap.tsx — style to match.

## Required Skills
- /writing-skill

## Files to create/modify (suggested)
- src/app/(dashboard)/dashboard/page.tsx — modify (Overview tab)
- src/app/(dashboard)/dashboard/history/page.tsx — create (Commits history)
- src/app/(dashboard)/dashboard/advice/page.tsx — create (AI Advice timeline)
- src/components/Heatmap.tsx — modify (restyling)

## Description
Implement the three main dashboard views as sub-routes:
1. Overview: Display the restyled Heatmap and today's summary.
2. History: List of past commits with exercise summaries (GitHub-style list).
3. AI Advice: A vertical timeline of coaching tips received across all commits.
Restyle the Heatmap to use the GitHub Light color palette.

## Acceptance
- [ ] Dashboard tabs (Overview, History, AI Advice) are all functional.
- [ ] Heatmap uses the correct GitHub colors (grays and greens).
- [ ] History page shows a clear list of past workouts.
- [ ] AI Advice page renders a timeline of coaching feedback.

## Needs tests
no

---

## Implementation log (filled by dev after successful commit)
- Commit: <hash> — <subject>
- Files modified:
  - path/to/file.ext (created | modified)
- Tests added: <count> (vitest) | none required
- Notes: <surprises, follow-ups, or any file touched outside the suggested list with reason>