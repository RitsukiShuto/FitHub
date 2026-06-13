# Design: FitHub Project Setup

## Existing conventions honored
- Source of truth: AGENTS.md
- Language & framework: Next.js (TypeScript) with App Router
- Folder structure pattern: App Router conventions (src/app, src/components, src/lib)
- Naming conventions: Functional components with React hooks; TypeScript for type safety (AGENTS.md)
- State / data-flow pattern: Supabase for Database and Authentication (AGENTS.md)
- Testing setup: `npm test` mentioned; will initialize Vitest for Next.js (standard for modern Next.js/Supabase projects)
- Specific rules being honored: Tailwind CSS for styling, shadcn/ui for components (AGENTS.md)

## Technical approach
The application is a Next.js (App Router) web app integrated with Supabase for data persistence and authentication. The core data model consists of `projects` (goal-oriented training phases) and `commits` (individual workout sessions). Each commit tracks training logs (exercises, sets, reps). Data flows from client-side forms through Next.js Server Actions to Supabase. AI feedback is generated via OpenAI by analyzing commit data and project goals, then persisted back to the database. The UI centers on a contribution heatmap that visualizes workout frequency and intensity.

## Modules / components touched
- `Database Schema` — Defines Postgres tables for `profiles`, `projects`, `commits`, and `exercises`.
- `Supabase Client` — Shared infrastructure for DB access and Auth.
- `Project Service` — Core logic for creating and tracking workout goals.
- `Commit Service` — Logic for logging sessions, validation, and progress tracking.
- `AI Service` — OpenAI integration to generate actionable training advice.
- `Heatmap Component` — Contribution graph visualization.

## Patterns / abstractions
- **Server Actions**: Used for all data mutations (Project creation, Commit logging) to minimize client-side logic.
- **Service Layer**: Business logic (AI calls, goal calculations) abstracted into standalone services in `src/lib/services`.
- **Supabase Auth**: Leveraging Supabase for user session management.

## Trade-offs
- Chose **Supabase** over a custom Express/Node backend to leverage rapid development of Auth and DB features as per AGENTS.md.
- Chose **shadcn/ui** for UI components to ensure a professional look with minimal boilerplate, as specified in AGENTS.md.
- Chose **Vitest** for testing as it integrates seamlessly with Next.js and is faster than Jest for modern ESM projects.

## Out of scope (technical)
- React Native / iOS implementation (reserved for future phase).
- Real-time features (websockets).
- Multi-tenancy beyond standard user isolation.

## Gaps for human attention
- None identified; AGENTS.md and scope.md are well-aligned.
