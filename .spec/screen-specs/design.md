# Design: FitHub Screen UI & UX Overhaul

## Existing conventions honored
- Source of truth: AGENTS.md
- Language & framework: Next.js (TypeScript), Tailwind CSS.
- Folder structure pattern: App Router (src/app).
- Naming conventions: Functional components with hooks, services in src/lib/services.
- State / data-flow pattern: React state for UI, Supabase for persistence.
- Testing setup: Vitest (existing tests in src/lib/services/__tests__).
- Specific rules being honored: "Use shadcn/ui for UI components" (AGENTS.md).

## Technical approach
The overhaul will implement a "GitHub Light" aesthetic across the entire application, focusing on high contrast, clean borders, and a white/gray/green palette. The application will be organized into three main areas: a marketing-focused landing page, a persistent dashboard shell with a sidebar, and dedicated workflow pages for project creation and workout logging.

Data flow will center around an "active project" context within the dashboard. The dashboard will use sub-route tabs (/dashboard, /dashboard/history, /dashboard/advice) to maintain state in the URL. AI integration will be extended to provide strategic focus points during project creation, and the workout log will fetch historical performance to provide "hints" during data entry.

## Modules / components touched
- Sidebar — Persistent navigation, project switcher, and user settings.
- DashboardLayout — Shared container for dashboard sub-routes.
- Heatmap — Re-styled contribution graph component.
- ProjectWizard — Multi-step form for creating goal-oriented projects.
- WorkoutLog — Dynamic form for exercise entry with historical hints.
- AIAdviceView — Timeline-style history of coaching feedback.

## Patterns / abstractions
- Multi-step Form Pattern: Used for the project wizard to manage complex state transitions.
- Service Extension: Extending existing lib/services to support new UI requirements (e.g., performance hints).
- Sub-route Tabs: Using Next.js file-based routing for dashboard sections to ensure linkability.

## Trade-offs
- Chose sub-routes for dashboard tabs over simple state to improve UX (browser back button, deep linking).
- Chose Client-side state for the Wizard for immediate feedback, persisting only on final step confirmation.
- Chose to refactor current dashboard into a grouped route (dashboard) to share the sidebar layout cleanly across multiple views.

## Out of scope (technical)
- Dark mode support (specifically targeting "GitHub Light").
- Real-time AI chat interaction.
- Modifications to the database schema (existing schema is sufficient).