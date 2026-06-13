# Scope: FitHub Screen UI & UX Overhaul

## Objective
Enable fitness enthusiasts to track their workouts using a developer-friendly, GitHub-inspired interface with goal-oriented projects and AI-driven advice.

## User stories
- As a visitor, I want to see a professional landing page so that I can understand FitHub's value proposition and sign in using Google.
- As a trainee, I want a dashboard that summarizes my progress and displays a contribution graph so that I stay motivated through visual consistency.
- As a trainee, I want to create goal-oriented projects through a wizard so that I have a structured plan for my fitness journey.
- As a trainee, I want to log my daily workouts with exercise-specific sets and a commit message so that I can track my performance and see it on the heatmap.
- As a trainee, I want to view my AI advice history so that I can reflect on coaching tips and progress over time.

## Acceptance criteria
- [ ] Renders Home Screen with "トレーニングを、コミットしよう。" hero, Google Sign-in button, and feature preview (code snippet and mini heatmap).
- [ ] Displays Dashboard with sidebar (Project List, Settings, Sign Out), header with active project, today's summary, next step plan, and a GitHub-style contribution graph.
- [ ] Dashboard includes tabs for Overview, History (Commits), and AI Advice.
- [ ] Provides a Workout Log (/commit) page with a project dropdown, dynamic exercise blocks (add/delete), set-level management (weight/reps), and a commit message textarea.
- [ ] Workout Log displays "previous performance hints" (e.g., "Prev: 80kg x 8") if data exists.
- [ ] Implements a 4-step Project Creation Wizard (/projects/new) covering Goal Setting, Resource Setting, Strategy & Action (AI-assisted), and Confirmation.
- [ ] Project Wizard Step 3 generates dynamic Focus Points using AI based on the project goal.
- [ ] Displays AI Advice History in a vertical timeline or chat-style interface.
- [ ] All UI elements adhere to the "GitHub Light" aesthetic (clean, minimal card usage, typography-focused).
- [ ] Persists project and commit data to Supabase and uses Supabase Auth for session management.

## External Tools & Design Mocks
- Figma: none
- Other Tools: Supabase (Auth/DB), OpenAI (Strategy generation)

## Reference Files (Gold Standards)
- src/lib/services/project.ts — Gold Standard for Project data logic.
- src/lib/services/commit.ts — Gold Standard for Commit data logic.
- src/lib/services/ai.ts — Gold Standard for AI interaction logic.
- src/components/Heatmap.tsx — Existing heatmap component (to be restyled).

## Architecture constraints
- Next.js App Router.
- Tailwind CSS (GitHub Light aesthetic).
- Supabase for Auth/DB.
- Independent pages for major workflows.

## Reuse (do NOT recreate)
- src/lib/services/ — Reuse all data fetching and mutation logic.

## Out of scope
- Mobile-native implementation (iOS/Android).
- Social features (following other users, public feed).
- Advanced analytics beyond the contribution graph and today's summary.
- Payment/Subscription system.

## Unverified assumptions (RISK)
- Precise color palette for "GitHub Light" (will infer from common GitHub-like UI patterns).
- Specific SVG/Icons for Project Wizard (will use Lucide-React).

## Context
FitHub aims to gamify fitness for developers by using the familiar contribution graph "grass" metaphor. The current implementation needs a complete UI/UX overhaul to align with a "GitHub Light" theme, moving away from generic components to a structured, goal-oriented system of "Projects" and "Commits" supported by AI coaching.
