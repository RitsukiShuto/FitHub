# 001 — Configure Firebase App Hosting YAMLs

## Context files (read for understanding — do not modify)
- package.json — check dependencies and build scripts
- .env.example — identify required environment variables

## Reference files (STRICT STYLE MATCH)
- None (First time setup for Firebase App Hosting)

## Required Skills
- None

## Files to create/modify (suggested)
- apphosting.yaml — create (base configuration)
- apphosting.dev.yaml — create (dev environment settings)
- apphosting.prod.yaml — create (prod environment settings)

## Description
Create the configuration files required for Firebase App Hosting. 
- `apphosting.yaml` should contain the base configuration for the Next.js app.
- `apphosting.dev.yaml` and `apphosting.prod.yaml` should map the environment variables (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `OPENAI_API_KEY`) to their respective secrets in Google Cloud Secret Manager.
- Use standard naming conventions for secrets (e.g., `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `OPENAI_API_KEY`).

## Acceptance
- [ ] `apphosting.yaml` exists in the root directory.
- [ ] `apphosting.dev.yaml` exists in the root directory and contains mappings for dev secrets.
- [ ] `apphosting.prod.yaml` exists in the root directory and contains mappings for prod secrets.
- [ ] Configuration follows the modern Firebase App Hosting schema.

## Needs tests
no

---

## Implementation log (filled by dev after successful commit)
- Commit: 84b761f — feat(firebase-deployment): configure app hosting yamls
- Files modified:
  - apphosting.yaml (created)
  - apphosting.dev.yaml (created)
  - apphosting.prod.yaml (created)
- Tests added: none required
- Context & Reference files read:
  - package.json
  - .env.example
- Notes: Used v1beta1 API version to support secret management; set BUILD availability for NEXT_PUBLIC_ variables.
