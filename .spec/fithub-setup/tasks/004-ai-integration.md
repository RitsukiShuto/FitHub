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
- Commit: <hash> — <subject>
- Files modified:
  - path/to/file.ext (created | modified)
- Tests added: <count> (<tool>) | none required
- Notes: <surprises, follow-ups, or any file touched outside the suggested list with reason>
