# AGENTS.md

## Project Overview
FitHub is a fitness management app designed to track training logs (exercises, sets, weights) with a contribution graph similar to GitHub.
- **Tech Stack:** Next.js (TypeScript), Tailwind CSS, Supabase (Postgres).
- **Core Concepts:**
  - **Project:** Goal-oriented (e.g., "Bench press 100kg in 3 months").
  - **Commit:** Individual session record plotted on a contribution heatmap.
  - **AI Advice:** Feedback generated per commit and per project progress.

## Setup Commands
- Install dependencies: `npm install`
- Start development server: `npm run dev`
- Build for production: `npm run build`
- Deployment: Automatic via Vercel integration with GitHub.

## Development Workflow
- Next.js App Router is used for routing.
- Styling is handled via Tailwind CSS.
- Database and Authentication are managed by Supabase.

## Testing Instructions
- Run all tests: `npm test`
- Framework: Vitest

## Code Style
- TypeScript for type safety.
- Functional components with React hooks.
- Use `shadcn/ui` for UI components.

## Architecture Constraints
- Web first (Next.js).
- Hosting: Vercel (recommended for Next.js).
- Shared logic should consider future iOS support via React Native (Expo).
- Relational data structure in Postgres for Project/Commit hierarchies.
