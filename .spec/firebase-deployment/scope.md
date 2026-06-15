# Scope: Firebase Deployment

## Objective
Enable the development team to deploy the FitHub application to Firebase App Hosting for both development and production environments so that the application is accessible to users and stakeholders.

## User stories
- As a developer, I want the application to be automatically deployed to a development environment on Firebase so that I can verify changes in a live environment.
- As a project owner, I want the application to be deployed to a production environment on Firebase so that end-users can access the stable version of the app.
- As a developer, I want deployment to be automated via GitHub Actions so that I don't have to perform manual steps for every release.

## Acceptance criteria
- [ ] Configures Firebase App Hosting for the repository.
- [ ] Creates a GitHub Actions workflow for the `dev` environment (`dev-fithub` project).
- [ ] Creates a GitHub Actions workflow for the `prod` environment (`prod-fithub-placeholder` project).
- [ ] Successful deployment of the Next.js app to Firebase for both environments.
- [ ] Rejects deployments if the build step fails in GitHub Actions.
- [ ] Persists environment variables (like Supabase keys) correctly in the Firebase deployment.

## External Tools & Design Mocks
- Firebase Console: Link repository and manage projects.
- GitHub Actions: For CI/CD automation.

## Reference Files (Gold Standards)
- None (First time setup for Firebase).

## Architecture constraints
- Use Firebase App Hosting (modern approach for Next.js).
- Environment-specific deployment via GitHub Actions.

## Reuse (do NOT recreate)
- Existing Next.js build scripts.

## Out of scope
- Manual creation of Firebase projects (User task).
- Initial linking of repository in Firebase Console (User task).
- DNS/Domain configuration beyond standard Firebase subdomains.
- Data migration.
- Admin UI for deployment status.

## Unverified assumptions (RISK)
- The user will manually create the Firebase projects and link them to the repository in the Firebase Console (required for App Hosting).
- Secrets (like Supabase URLs/Keys) will be managed in Firebase App Hosting secrets or GitHub Actions secrets.

## Context
FitHub is being prepared for production release. To ensure a stable and scalable hosting environment, the user has chosen Firebase App Hosting. This setup involves configuring two separate environments (dev and prod) to maintain a healthy release cycle, with automated deployments triggered via GitHub Actions.
