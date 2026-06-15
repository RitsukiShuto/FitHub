# 002 — Setup GitHub Actions CI Workflows

## Context files (read for understanding — do not modify)
- package.json — check lint, test, and build scripts

## Reference files (STRICT STYLE MATCH)
- None (First time setup for GitHub Actions)

## Required Skills
- None

## Files to create/modify (suggested)
- .github/workflows/ci-dev.yml — create (CI for develop branch)
- .github/workflows/ci-prod.yml — create (CI for main branch)

## Description
Create GitHub Actions workflows to serve as quality gates for deployment. 
- `ci-dev.yml` should trigger on Pull Requests to the `develop` branch and pushes to `develop`.
- `ci-prod.yml` should trigger on Pull Requests to the `main` branch and pushes to `main`.
- Both workflows should:
  - Checkout code.
  - Setup Node.js.
  - Install dependencies (`npm ci`).
  - Run linting (`npm run lint`).
  - Run tests (`npm test`).
  - Run build (`npm run build`).
- If any step fails, the workflow should fail, thereby preventing the code from being considered "deployable" (and blocking PR merges if configured in GitHub).

## Acceptance
- [ ] `.github/workflows/ci-dev.yml` exists and triggers on `develop` branch.
- [ ] `.github/workflows/ci-prod.yml` exists and triggers on `main` branch.
- [ ] Both workflows include `lint`, `test`, and `build` steps.
- [ ] Workflows use `npm ci` for consistent dependency installation.

## Needs tests
no

---

## Implementation log (filled by dev after successful commit)
- Commit: 8d2581d4217ef7eb3a5ea2b6bdde28a980c88239 — feat(firebase-deployment): setup github actions ci workflows
- Files modified:
  - .github/workflows/ci-dev.yml (created)
  - .github/workflows/ci-prod.yml (created)
- Tests added: none required
- Context & Reference files read:
  - package.json
- Notes: none
