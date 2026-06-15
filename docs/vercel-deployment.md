# Vercel Deployment Guide

FitHubをVercelにデプロイする手順です。VercelはNext.jsに最適化されており、ゼロ構成でデプロイ可能です。

## 1. Vercelプロジェクトの作成
1. [Vercel Dashboard](https://vercel.com/dashboard) にログインします。
2. **"Add New..."** > **"Project"** を選択します。
3. GitHubリポジトリ `RitsukiShuto/FitHub` をインポートします。

## 2. 環境変数の設定
ビルド設定画面の **"Environment Variables"** セクションで、以下の変数を追加してください。

| Key | Value (例) |
|-----|-----------|
| `NEXT_PUBLIC_SUPABASE_URL` | あなたのSupabaseプロジェクトURL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | あなたのSupabase Anon Key |
| `OPENAI_API_KEY` | (AI機能を使用する場合) OpenAI API Key |

## 3. デプロイ
1. **"Deploy"** ボタンをクリックします。
2. 以降、`main` ブランチにプッシュするたびに自動的に本番環境が更新されます。
3. 他のブランチ（例：`develop`）にプッシュすると、プレビュー環境が自動生成されます。

## 4. Supabaseとの連携 (推奨)
Vercelのプロジェクト設定 > **"Integrations"** から Supabase を追加すると、環境変数の同期がさらに簡単になります。
