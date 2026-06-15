# 003 — Project Creation Wizard

## Context files (read for understanding — do not modify)
- src/lib/services/project.ts — project creation logic.
- src/lib/services/ai.ts — AI advice logic.

## Reference files (STRICT STYLE MATCH)
- src/lib/services/ai.ts — logic for AI interaction.

## Required Skills
- /writing-skill

## Files to create/modify (suggested)
- src/app/projects/new/page.tsx — create (4-step wizard)
- src/lib/services/ai.ts — modify (add strategy generation)

## Description
Implement a 4-step project creation wizard at /projects/new.
Steps:
1. Goal Setting (Name, Goal description).
2. Resource Setting (Days per week, equipment).
3. Strategy & Action (AI-assisted focus points).
4. Confirmation.
Extend aiService to generate "Focus Points" based on the project goal in Step 3.

## Acceptance
- [ ] Wizard successfully navigates through all 4 steps.
- [ ] Step 3 triggers AI to generate dynamic focus points.
- [ ] Final step successfully creates the project in Supabase.
- [ ] UI follows the clean, minimal wizard pattern.

## Needs tests
yes | tool = vitest, location = src/lib/services/__tests__/ai.test.ts

---

## Implementation log (filled by dev after successful commit)
- Commit: 37c37e957fc4821c0ecff07c97b538a71a2dbfc6 — feat(screen-specs): implement project creation wizard UI
- Files modified:
  - src/app/projects/new/page.tsx (created)
  - src/lib/services/ai.ts (modified)
  - src/lib/services/__tests__/ai.test.ts (modified)
- Tests added: 2 (vitest)
- Context & Reference files read:
  - src/lib/services/project.ts
  - src/lib/services/ai.ts
- Notes: Combined implementation from Task 003 and Fix 002. AI focus points generation logic was added to aiService and a 4-step wizard UI was created using shadcn/ui components.