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
- Commit: <hash> — <subject>
- Files modified:
  - path/to/file.ext (created | modified)
- Tests added: <count> (vitest) | none required
- Notes: <surprises, follow-ups, or any file touched outside the suggested list with reason>