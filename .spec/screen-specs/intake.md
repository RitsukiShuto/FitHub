# Intake: screen-specs

## PR target branch
main (assumed default as remote HEAD is not set)

## Raw prompt
docs/superpowers/specs/2026-06-13-screen-specifications-design.md に従って実装を開始してください

## Clarifications (Q&A)
### Q1 — 既存コードの扱いについて: デザイン刷新
**Recommended:** 全面的に刷新。
**User answered:** お願いします。（承諾）

### Q2 — 画面遷移とUI構成について: 独立したページ
**Recommended:** 独立したページ（/commit, /projects/new 等）。
**User answered:** 独立したページでお願いします。

### Q3 — 参考にする「Gold Standard」について: 既存サービス層の再利用
**Recommended:** src/lib/services/ 配下のロジックを再利用。
**User answered:** それでお願いします。

## Confirmed feature behavior
- **Theme:** GitHub Light (clean, minimal card usage).
- **Language:** Japanese.
- **Home Screen:** Catchphrase "トレーニングを、コミットしよう。", Google Sign-in, Feature Preview.
- **Dashboard:** Sidebar (Project List, Settings, Sign Out), Header, Today's Summary, Next Step (Plan), Contribution Graph.
- **Workout Log (/commit):** Project dropdown, multi-exercise blocks, set-level management, commit message.
- **Project Wizard (/projects/new):** 4-step wizard (Goal, Resource, Strategy, Confirmation).
- **AI Advice History:** Timeline/chat-style history.

## Reference Files (confirmed by user)
- src/lib/services/project.ts — Gold Standard for Project data logic.
- src/lib/services/commit.ts — Gold Standard for Commit data logic.
- src/lib/services/ai.ts — Gold Standard for AI interaction logic.
- src/components/Heatmap.tsx — Existing heatmap component (to be restyled).

## Architecture constraints (confirmed)
- Next.js App Router.
- Tailwind CSS (GitHub Light aesthetic).
- Supabase for Auth/DB.
- Independent pages for major workflows.

## Reuse (do NOT recreate)
- src/lib/services/ — Reuse all data fetching and mutation logic.

## Unverified assumptions (RISK)
- Precise color palette for "GitHub Light" (will infer from common GitHub-like UI patterns).
- Specific SVG/Icons for Project Wizard (will use Lucide-React).
