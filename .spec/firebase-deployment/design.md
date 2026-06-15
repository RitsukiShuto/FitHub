# Design: Firebase Deployment

## Existing conventions honored
- Source of truth: AGENTS.md
- Language & framework: Next.js (TypeScript)
- Folder structure pattern: Standard Next.js with App Router
- Naming conventions: Standard GitHub Actions and Firebase configuration names
- State / data-flow pattern: N/A (Infrastructure)
- Testing setup: Vitest (from AGENTS.md and package.json)
- Specific rules being honored: "Next.js App Router is used for routing" (AGENTS.md), "Framework: Vitest" (AGENTS.md).

## Technical approach
The feature implements a multi-environment deployment strategy using **Firebase App Hosting**. We create environment-specific configuration files (`apphosting.dev.yaml` and `apphosting.prod.yaml`) that define runtime settings and map environment variables to Google Cloud Secret Manager. 

To ensure deployment stability, **GitHub Actions** workflows are implemented for `develop` and `main` branches. These workflows act as quality gates by running linting, tests, and a production build before code is merged or pushed to the deployment branches. Firebase App Hosting's native GitHub integration will then automatically deploy the validated code.

## Modules / components touched
- `Firebase App Hosting Config` — defines the runtime environment, CPU/Memory, and environment variable mappings.
- `GitHub Actions Workflows` — handles CI (lint, test, build) for dev and prod environments.

## Patterns / abstractions
- Reuses Firebase App Hosting's **environment-aware configuration** pattern.
- Reuses standard **GitHub Actions CI/CD** patterns for Next.js applications.

## Trade-offs
- Chose **native App Hosting deployment** over manual Firebase CLI deployment in GitHub Actions. This honors the "modern approach" requested and simplifies secret management by leveraging Google Cloud Secret Manager integration directly in the YAML files.
- Chose **branch-based environment mapping** (`develop` and `main`) to align with Firebase App Hosting's backend architecture.

## Out of scope (technical)
- Creation of Firebase Projects and Backends (manual user task).
- Linking GitHub repository to Firebase App Hosting (manual user task).
- Provisioning secrets in Google Cloud Secret Manager (manual user task).

## Gaps for human attention
- The user MUST manually create the Firebase projects (`dev-fithub` and `prod-fithub-placeholder`) and link them to the repository in the Firebase Console as these actions cannot be automated via file changes alone.
- The user MUST set the required secrets in Google Cloud Secret Manager (e.g., via `firebase apphosting:secrets:set`) before the first deployment.
