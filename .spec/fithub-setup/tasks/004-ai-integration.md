# 004 — AI Advice Integration

## Context files (read for understanding — do not modify)
- conductor/tracks/fithub-setup/design.md — AI integration plan

## Reference files (STRICT STYLE MATCH)
- AGENTS.md — tech stack

## Required Skills
- (None)

## Files to create/modify (suggested)
- src/lib/services/ai.ts — create (OpenAI wrapper)
- src/app/api/advice/route.ts — create (API route for advice generation)

## Description
Integrate OpenAI API to generate training advice. The service should take a commit (workout session) and the project goal, then return actionable feedback. This advice should be saved to the database associated with the commit.

## Acceptance
- [ ] AI service successfully calls OpenAI and receives a response.
- [ ] Advice is generated and displayed after a commit.
- [ ] Advice is relevant to the exercises logged and the project goal.

## Needs tests
yes | tool = Vitest, location = src/lib/services/__tests__

---

## Implementation log (filled by dev after successful commit)
- Commit: 0046a0f9c42bf81907be6d1310afc5b94b1544a6 — feat(fithub-setup): integrate openai for training advice generation
- Files modified:
  - src/lib/services/ai.ts (created)
  - src/app/api/advice/route.ts (created)
  - src/lib/services/commit.ts (modified)
  - src/lib/services/__tests__/ai.test.ts (created)
  - src/lib/services/__tests__/commit.test.ts (modified)
  - .env.example (modified)
- Tests added: 5 (Vitest) | none required
- Context & Reference files read:
  - conductor/tracks/fithub-setup/design.md
  - AGENTS.md
- Notes: Added getCommitById and updateCommitAdvice to commitService to support AI advice persistence. Added OPENAI_API_KEY to .env.example.
