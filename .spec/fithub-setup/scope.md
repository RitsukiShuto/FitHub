# Scope: FitHub Project Setup

## Objective
Enable fitness enthusiasts to track workout projects and session commits so that they can visualize progress through a contribution heatmap and receive AI-driven feedback.

## User stories
- As a user, I want to create workout projects with specific goals so that I can track my fitness milestones.
- As a user, I want to record individual training sessions (commits) so that I can log my exercises, sets, and reps.
- As a user, I want to see a contribution heatmap of my workouts so that I can visualize my consistency over time.
- As a user, I want to receive AI-generated advice based on my training sessions so that I can improve my performance.

## Acceptance criteria
- [ ] Displays a contribution heatmap showing workout frequency and intensity.
- [ ] Persists workout projects with associated goals and session commits.
- [ ] Rejects invalid exercise logs (e.g., negative weights or reps).
- [ ] Generates and displays AI advice after each workout session commit.
- [ ] Displays project progress toward defined goals.
- [ ] Returns error messages for empty workout records.

## External Tools & Design Mocks
- Figma: none
- Other Tools: Supabase, OpenAI API

## Reference Files (Gold Standards)
- (None - Greenfield project)

## Architecture constraints
- Web first (Next.js), then iOS (React Native).
- Structured relational data (Postgres) to handle Project/Commit hierarchies.

## Reuse (do NOT recreate)
- Standard UI components (likely using a library like shadcn/ui for speed and polish).

## Out of scope
- Real-time social feed.
- Payment integration.
- Native iOS application (Phase 1).

## Unverified assumptions (RISK)
- Specific AI model to be used (OpenAI is the default assumption).
- Authentication method (Supabase Auth or NextAuth expected).

## Context
FitHub is a fitness tracking application that gamifies workout consistency using a GitHub-style contribution graph. It organizes training into goal-oriented "Projects" and individual session "Commits". The goal is to provide users with both visual progress and actionable AI feedback.
