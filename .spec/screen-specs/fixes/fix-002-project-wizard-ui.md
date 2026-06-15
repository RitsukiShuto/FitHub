# fix-002 — Implement Project Wizard UI and Finalize Task 003

## Context files (read for understanding — do not modify)
- .spec/screen-specs/design.md — target UI style and multi-step form pattern.
- .spec/screen-specs/tasks/003-project-wizard.md — original requirements.
- src/lib/services/ai.ts — logic for AI interaction (already extended in Task 003).
- src/lib/services/project.ts — project creation logic.

## Reference files (STRICT STYLE MATCH)
- src/app/page.tsx — basic UI style context.
- src/components/ui/card.tsx — shadcn component usage.

## Required Skills
- /writing-skill

## Files to create/modify (suggested)
- src/app/projects/new/page.tsx — create (4-step wizard UI)
- .spec/screen-specs/tasks/003-project-wizard.md — modify (append implementation log)

## Description
The previous session for Task 003 reached its turn limit. It successfully implemented the backend logic in `src/lib/services/ai.ts` and added tests, but the UI was not created and changes were not committed.

Implement the 4-step project creation wizard at `src/app/projects/new/page.tsx`.
Steps:
1. **Goal Setting**: Input for project name and goal description.
2. **Resource Setting**: Input for resources (days/week, equipment).
3. **Strategy & Action**: Call `aiService.generateFocusPoints(goal, resources)` to display 3 AI-generated focus points.
4. **Confirmation**: Show summary and "Create Project" button.

Technical Requirements:
- Use `shadcn/ui` components.
- Follow the "GitHub Light" aesthetic (clean borders, minimal colors).
- On final step, call `projectService.createProject`. Since the schema doesn't have fields for resources/focus points, append these to the `description` or `goal` field during creation.
- Ensure the user is authenticated (use a mock user ID if auth is not yet implemented, or check existing patterns in `src/app/page.tsx`).

Finalization:
- Verify the wizard works end-to-end.
- Commit ALL changes from the original Task 003 and this fix (including `ai.ts`, tests, and `page.tsx`).
- Fill out the implementation log in `.spec/screen-specs/tasks/003-project-wizard.md`.

## Acceptance
- [ ] Wizard successfully navigates through all 4 steps.
- [ ] Step 3 triggers AI and displays focus points.
- [ ] Final step successfully creates the project in Supabase.
- [ ] UI follows the clean, minimal pattern.
- [ ] ALL Task 003 related changes are committed.
- [ ] Task 003 implementation log is updated.

## Needs tests
no (logic tests already added in previous session)

---

## Implementation log (filled by dev after successful commit)
- Commit: 37c37e957fc4821c0ecff07c97b538a71a2dbfc6 — feat(screen-specs): implement project creation wizard UI
- Files modified:
  - src/app/projects/new/page.tsx (created)
  - src/lib/services/ai.ts (modified in Task 003)
  - src/lib/services/__tests__/ai.test.ts (modified in Task 003)
  - .spec/screen-specs/tasks/003-project-wizard.md (modified)
- Tests added: 2 (vitest)
- Context & Reference files read:
  - .spec/screen-specs/design.md
  - .spec/screen-specs/tasks/003-project-wizard.md
  - src/lib/services/ai.ts
  - src/lib/services/project.ts
  - src/app/page.tsx
  - src/components/ui/card.tsx
- Notes: Successfully implemented the Project Wizard UI and committed all related changes from Task 003 and Fix 002. Verified AI focus points generation logic with vitest.
