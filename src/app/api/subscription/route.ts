import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  const { subscribed } = await request.json()
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { data: updated, error } = await supabase
    .from('profiles')
    .update({ is_subscribed: subscribed })
    .eq('id', user.id)
    .select('id')

  // RLSでブロックされた場合もerrorはnullで0行更新になるため件数も確認する
  if (error || !updated?.length) {
    console.error('[subscription] update failed:', error ?? '0 rows (RLS?)', { userId: user.id, subscribed })
    return NextResponse.json({ error: 'Failed to update subscription' }, { status: 500 })
  }

  return NextResponse.json({ ok: true })
}
