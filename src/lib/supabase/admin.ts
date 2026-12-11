import { createClient as createSupabaseClient } from '@supabase/supabase-js'

// Service roleキーでRLSを回避するサーバー専用クライアント。
// Stripe Webhookなどユーザーセッションが存在しない文脈でのみ使用する。
export function createAdminClient() {
  return createSupabaseClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { persistSession: false } }
  )
}
