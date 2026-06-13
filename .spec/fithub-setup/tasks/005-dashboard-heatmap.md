# 005 — Dashboard & Heatmap UI

## Context files (read for understanding — do not modify)
- conductor/tracks/fithub-setup/design.md — UI approach
- AGENTS.md — styling rules

## Reference files (STRICT STYLE MATCH)
- AGENTS.md — shadcn/ui mention

## Required Skills
- (None)

## Files to create/modify (suggested)
- src/app/dashboard/page.tsx — create (Main dashboard view)
- src/components/Heatmap.tsx — create (GitHub-style contribution graph)
- src/components/ProjectList.tsx — create (List of projects and progress)

## Description
Build the main dashboard UI. This includes a contribution heatmap showing workout frequency and intensity (based on commits) and a list of active projects with their progress towards goals. Use shadcn/ui for consistent and professional styling.

## Acceptance
- [ ] Dashboard displays a contribution heatmap with workout data.
- [ ] Heatmap intensity varies based on the number/intensity of exercises in a commit.
- [ ] Project list displays progress percentages or goal milestones.
- [ ] UI is responsive and follows Tailwind/shadcn patterns.

## Needs tests
no

---

## Implementation log (filled by dev after successful commit)
- Commit: d9465ca — feat(fithub-setup): implement dashboard UI with activity heatmap and project list
- Files modified:
  - src/app/dashboard/page.tsx (created)
  - src/components/Heatmap.tsx (created)
  - src/components/ProjectList.tsx (created)
  - src/lib/services/commit.ts (modified)
- Tests added: none required
- Context & Reference files read:
  - conductor/tracks/fithub-setup/design.md
  - AGENTS.md
- Notes: Added getCommitsByUser to commitService to fetch user activity for the heatmap.
