import { createClient } from '@/lib/supabase/server'
import { stripe } from '@/lib/stripe'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  if (!process.env.STRIPE_SECRET_KEY) {
    console.error('[subscription/cancel] STRIPE_SECRET_KEY is not set')
    return NextResponse.json({ error: 'Stripeが設定されていません' }, { status: 500 })
  }

  const { cancelAtPeriodEnd } = await request.json()
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { data: profile } = await supabase
    .from('profiles')
    .select('stripe_subscription_id')
    .eq('id', user.id)
    .single()

  if (!profile?.stripe_subscription_id) {
    return NextResponse.json({ error: 'サブスクリプションが見つかりません' }, { status: 404 })
  }

  try {
    await stripe.subscriptions.update(profile.stripe_subscription_id, {
      cancel_at_period_end: cancelAtPeriodEnd,
    })
  } catch (err) {
    console.error('[subscription/cancel] stripe error:', err, { userId: user.id })
    return NextResponse.json({ error: 'Failed to update subscription' }, { status: 500 })
  }

  const { data: updated, error } = await supabase
    .from('profiles')
    .update({ subscription_cancel_at_period_end: cancelAtPeriodEnd })
    .eq('id', user.id)
    .select('id')

  // RLSでブロックされた場合もerrorはnullで0行更新になるため件数も確認する
  if (error || !updated?.length) {
    console.error('[subscription/cancel] db update failed:', error ?? '0 rows (RLS?)', { userId: user.id })
    return NextResponse.json({ error: 'Failed to update subscription' }, { status: 500 })
  }

  return NextResponse.json({ ok: true })
}
