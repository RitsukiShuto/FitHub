# Intake: Firebase Deployment

## PR target branch
main

## Raw prompt
本番環境をFireBaseで稼働させるため、dev, prodそれぞれFireBaseにデプロイしたいです。

## Clarifications (Q&A)
### Q1 — Git Branch: プルリクエストのターゲットブランチは何に設定しますか？
**Recommended:** main
**User answered:** main

### Q2 — Deployment Method: Next.jsをFirebaseにデプロイする方法を選択してください。
**Recommended:** Firebase App Hosting (Recommended)
**User answered:** Firebase App Hosting (Recommended)

### Q3 — Project IDs: dev用とprod用のFirebaseプロジェクトIDを教えてください。
**Recommended:** dev-fithub, prod-fithub
**User answered:** dev-fithub, prodは未定

### Q4 — CI/CD: GitHub Actionsによる自動デプロイ設定も含めますか？
**Recommended:** Yes
**User answered:** Yes

## Confirmed feature behavior
- **Environments:** `dev` and `prod`.
- **Method:** Firebase App Hosting.
- **Project IDs:** `dev-fithub` for development, `prod-fithub-placeholder` for production (to be updated).
- **Automation:** GitHub Actions workflows for both environments.

## Reference Files (confirmed by user)
- None (First time setup for Firebase).

## Architecture constraints (confirmed)
- Use Firebase App Hosting (modern approach for Next.js).
- Environment-specific deployment via GitHub Actions.

## Reuse (do NOT recreate)
- Existing Next.js build scripts.

## Unverified assumptions (RISK)
- The user will manually create the Firebase projects and link them to the repository in the Firebase Console (required for App Hosting).
- Secrets (like Supabase URLs/Keys) will be managed in Firebase App Hosting secrets or GitHub Actions secrets.
