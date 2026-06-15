# 003 — Add Deployment Documentation and Guide

## Context files (read for understanding — do not modify)
- .spec/firebase-deployment/design.md — technical overview
- .env.example — required variables

## Reference files (STRICT STYLE MATCH)
- None

## Required Skills
- None

## Files to create/modify (suggested)
- docs/deployment.md — create (deployment guide)

## Description
Since Firebase App Hosting requires manual steps (project creation, GitHub linking, secret provisioning) that cannot be fully automated via code, create a comprehensive deployment guide.
The guide should include:
- Steps to create Firebase projects `dev-fithub` and `prod-fithub-placeholder`.
- Instructions for linking the GitHub repository in the Firebase Console.
- Commands to set secrets using the Firebase CLI (`firebase apphosting:secrets:set`).
- Explanation of how the GitHub Actions workflows interact with the deployment process.

## Acceptance
- [ ] `docs/deployment.md` exists and contains clear, step-by-step instructions.
- [ ] Guide covers all required secrets identified in `.env.example`.
- [ ] Guide explains the environment-to-branch mapping.

## Needs tests
no

---

## Implementation log (filled by dev after successful commit)
- Commit: 093876cc936a2ce99aaf38722df7fc95d3508345 — docs(firebase-deployment): add deployment guide for firebase app hosting
- Files modified:
  - docs/deployment.md (created)
- Tests added: none required
- Context & Reference files read:
  - .spec/firebase-deployment/design.md
  - .env.example
- Notes: none
