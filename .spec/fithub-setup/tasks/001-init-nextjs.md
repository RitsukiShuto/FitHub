# 001 — Initialize Next.js & UI

## Context files (read for understanding — do not modify)
- AGENTS.md — tech stack and style rules

## Reference files (STRICT STYLE MATCH)
- AGENTS.md — contains the project setup commands and libraries

## Required Skills
- (None)

## Files to create/modify (suggested)
- package.json — create (basic dependencies)
- next.config.ts — create (Next.js config)
- tailwind.config.ts — create (Tailwind config)
- src/app/layout.tsx — create (Base layout with shadcn/ui styles)
- src/app/page.tsx — create (Landing page placeholder)

## Description
Initialize a new Next.js project with TypeScript, Tailwind CSS, and shadcn/ui. This task sets up the basic shell and ensuring `npm run dev` and `npm test` are operational.

## Acceptance
- [x] `npm run dev` starts the Next.js server.
- [x] Tailwind CSS is working (verify with a styled component).
- [x] Initial project structure follows Next.js App Router conventions.

## Needs tests
no

---

## Implementation log (filled by dev after successful commit)
- Commit: 1a17185 — feat(fithub-setup): initialize Next.js project with TypeScript, Tailwind CSS, and Vitest
- Files modified:
  - .gitignore (created)
  - next.config.mjs (created)
  - package-lock.json (created)
  - package.json (created)
  - postcss.config.js (created)
  - src/app/globals.css (created)
  - src/app/layout.tsx (created)
  - src/app/page.tsx (created)
  - tailwind.config.ts (created)
  - tsconfig.json (created)
  - vitest.config.ts (created)
- Tests added: none required
- Context & Reference files read:
  - AGENTS.md
- Notes: none
