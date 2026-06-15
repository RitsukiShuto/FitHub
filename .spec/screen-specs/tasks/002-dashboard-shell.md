# 002 — Dashboard Shell & Sidebar

## Context files (read for understanding — do not modify)
- src/app/dashboard/page.tsx — current dashboard to be refactored.
- src/lib/supabase.ts — auth logic.

## Reference files (STRICT STYLE MATCH)
- src/components/ProjectList.tsx — existing project listing logic.

## Required Skills
- /writing-skill

## Files to create/modify (suggested)
- src/app/(dashboard)/layout.tsx — create (shared dashboard layout)
- src/components/Sidebar.tsx — create (project switcher, nav links)
- src/components/Header.tsx — create (active project display, summary)

## Description
Create a persistent dashboard shell using a Next.js grouped route (dashboard). The shell should include a Sidebar for navigation (Overview, History, Advice, Settings) and a Project Switcher. The Header should display the currently active project and a quick summary. Ensure the layout is responsive and follows the GitHub aesthetic.

## Acceptance
- [ ] Sidebar is persistent across dashboard sub-routes.
- [ ] Project switcher allows selecting from available projects.
- [ ] Header displays the currently active project.
- [ ] Logout button is functional in the sidebar.

## Needs tests
no

---

## Implementation log (filled by dev after successful commit)
- Commit: 63eb298 — feat(screen-specs): implement dashboard shell and sidebar
- Files modified:
  - .spec/screen-specs/design.md (created)
  - .spec/screen-specs/fixes/fix-001-screen-specs.md (created)
  - .spec/screen-specs/intake.md (created)
  - .spec/screen-specs/scope.md (created)
  - .spec/screen-specs/tasks.index.md (created)
  - .spec/screen-specs/tasks/001-foundation-landing.md (created)
  - .spec/screen-specs/tasks/002-dashboard-shell.md (created)
  - .spec/screen-specs/tasks/003-project-wizard.md (created)
  - .spec/screen-specs/tasks/004-workout-log.md (created)
  - .spec/screen-specs/tasks/005-dashboard-views.md (created)
  - conductor/plan.md (modified)
  - src/app/(dashboard)/dashboard/advice/page.tsx (created)
  - src/app/(dashboard)/dashboard/history/page.tsx (created)
  - src/app/(dashboard)/dashboard/new-project/page.tsx (created)
  - src/app/(dashboard)/dashboard/page.tsx (created)
  - src/app/(dashboard)/dashboard/settings/page.tsx (created)
  - src/app/(dashboard)/layout.tsx (created)
  - src/app/dashboard/page.tsx (deleted)
  - src/components/Header.tsx (created)
  - src/components/Sidebar.tsx (created)
  - src/lib/context/ProjectContext.tsx (created)
- Tests added: none required
- Context & Reference files read:
  - src/app/dashboard/page.tsx
  - src/lib/supabase.ts
  - src/components/ProjectList.tsx
- Notes: Finalized uncommitted work from previous session. Refactored dashboard into grouped route.