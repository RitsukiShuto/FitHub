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
- Commit: <hash> — <subject>
- Files modified:
  - path/to/file.ext (created | modified)
- Tests added: <count> (vitest) | none required
- Notes: <surprises, follow-ups, or any file touched outside the suggested list with reason>