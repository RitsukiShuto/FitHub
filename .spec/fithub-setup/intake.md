# Intake: FitHub Project Setup

## PR target branch
main

## Raw prompt
フィットネス管理アプリ(FitHub)を開発します。 コンセプト・要件の整理、技術スタック、フォルダ構成をヒアリングしながら決定してください。

## Clarifications (Q&A)
### Q1 — Feature Behavior: Core concepts and features?
**Recommended:** Focus on training logs (exercises, sets, weights) as the foundation.
**User answered:**
- Project-based fitness tracking (Home/Gym workout, Yoga, Pilates) linked to goals.
- Contribution graph (GitHub parody) for individual records (commits).
- AI advice per commit and per project.

### Q2 — Tech Stack: Languages or frameworks?
**Recommended:** Next.js (TypeScript) + Tailwind CSS + Supabase/Postgres. Good for data viz and AI integration.
**User answered:** No specific preference. Phase 1: Web app, Phase 2: iOS support.
**Decision:** Next.js (TypeScript) for Web, with an architectural eye toward React Native (Expo) for Phase 2 to maximize code sharing.

### Q3 — Data Structure: Project vs Commit relationship?
**Recommended:**
- Project: Goal-oriented (e.g., "Bench press 100kg in 3 months").
- Commit: Individual session record, plotted on the contribution graph.
- AI Advice: Feedback on commits and project progress.
**User answered:** Agreed with the recommended structure.

## Confirmed feature behavior
- **Inputs:** Exercise logs (type, sets, reps, weight, duration).
- **Outputs:** Contribution graph (heatmap), AI-generated advice/feedback.
- **Edge cases handled:** Empty records, Goal achievement tracking.
- **Out of scope (Phase 1):** Real-time social feed, Payment integration.

## Reference Files (confirmed by user)
- (None - Greenfield project)

## Architecture constraints (confirmed)
- Web first (Next.js), then iOS (React Native).
- Structured relational data (Postgres) to handle Project/Commit hierarchies.

## Reuse (do NOT recreate)
- Standard UI components (likely using a library like shadcn/ui for speed and polish).

## Unverified assumptions (RISK)
- Specific AI model to be used (OpenAI is the default assumption).
- Authentication method (Supabase Auth or NextAuth expected).
