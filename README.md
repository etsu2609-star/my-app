# Therapist Link

セラピストと利用者をつなぐ予約・チャットサービス。

- セラピスト一覧・詳細（地域・タグ・キーワード検索）
- 予約（30分枠、セラピストが確定／キャンセル、確定時にメール通知）
- チャット（スレッドごとの未読数表示）
- 掲載プラン（Stripe サブスクリプション。加入中かつ公開中のセラピストだけが一覧・詳細に表示される）

## 技術構成

| 項目 | 使用技術 |
| --- | --- |
| フレームワーク | Next.js 16（App Router、`src/proxy.ts`） |
| DB・認証・ストレージ | Supabase |
| 決済 | Stripe |
| メール | Resend |
| スタイル | Tailwind CSS 4 |

## セットアップ

1. 依存関係をインストールする。

   ```powershell
   npm install
   ```

2. `.env.example` を `.env.local` にコピーし、各キーを設定する。

3. 開発サーバーを起動して http://localhost:3000 を開く。

   ```powershell
   npm run dev
   ```

## スクリプト

| コマンド | 内容 |
| --- | --- |
| `npm run dev` | 開発サーバー |
| `npm run build` | 本番ビルド |
| `npm run lint` | ESLint |
| `npm test` | ユニットテスト（Vitest） |

## データベース

`supabase/migrations/` に DB の変更を SQL で置く。Supabase ダッシュボードで直接作ったテーブル・RLS は
まだリポジトリに入っていないため、Supabase CLI で現在の定義を取り込むこと。

```powershell
npx supabase login
npx supabase link --project-ref <プロジェクトID>
npx supabase db pull
```

## 権限の考え方

- 予約の作成・確定・キャンセルは API（`/api/appointments`、`/api/appointments/status`）経由で行い、
  サーバー側で本人確認・掲載条件・重複を確認する。
- `SUPABASE_SERVICE_ROLE_KEY` を使う `createAdminClient()` はサーバー専用。権限確認の後でだけ使う。
