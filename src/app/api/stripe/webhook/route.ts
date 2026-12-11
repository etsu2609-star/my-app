import { stripe } from '@/lib/stripe'
import { createAdminClient } from '@/lib/supabase/admin'
import { NextResponse } from 'next/server'
import type Stripe from 'stripe'

function periodEndOf(subscription: Stripe.Subscription): string | null {
  const seconds = subscription.items.data[0]?.current_period_end
  return seconds ? new Date(seconds * 1000).toISOString() : null
}

export async function POST(request: Request) {
  if (!process.env.STRIPE_WEBHOOK_SECRET) {
    console.error('[stripe/webhook] STRIPE_WEBHOOK_SECRET is not set')
    return NextResponse.json({ error: 'Webhook not configured' }, { status: 500 })
  }

  const body = await request.text()
  const signature = request.headers.get('stripe-signature')

  if (!signature) {
    return NextResponse.json({ error: 'Missing signature' }, { status: 400 })
  }

  let event: Stripe.Event
  try {
    event = stripe.webhooks.constructEvent(body, signature, process.env.STRIPE_WEBHOOK_SECRET)
  } catch (err) {
    console.error('[stripe/webhook] signature verification failed:', err)
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
  }

  const supabase = createAdminClient()

  switch (event.type) {
    case 'checkout.session.completed': {
      const session = event.data.object as Stripe.Checkout.Session
      const userId = session.client_reference_id
      if (!userId || typeof session.subscription !== 'string') break

      const subscription = await stripe.subscriptions.retrieve(session.subscription)

      const { error } = await supabase
        .from('profiles')
        .update({
          is_subscribed: true,
          stripe_subscription_id: subscription.id,
          subscription_cancel_at_period_end: subscription.cancel_at_period_end,
          subscription_current_period_end: periodEndOf(subscription),
        })
        .eq('id', userId)

      if (error) console.error('[stripe/webhook] checkout.session.completed update failed:', error, { userId })
      break
    }

    case 'customer.subscription.updated': {
      const subscription = event.data.object as Stripe.Subscription
      const userId = subscription.metadata.user_id
      if (!userId) break

      const { error } = await supabase
        .from('profiles')
        .update({
          is_subscribed: subscription.status === 'active' || subscription.status === 'trialing',
          subscription_cancel_at_period_end: subscription.cancel_at_period_end,
          subscription_current_period_end: periodEndOf(subscription),
        })
        .eq('id', userId)

      if (error) console.error('[stripe/webhook] customer.subscription.updated update failed:', error, { userId })
      break
    }

    case 'customer.subscription.deleted': {
      const subscription = event.data.object as Stripe.Subscription
      const userId = subscription.metadata.user_id
      if (!userId) break

      const { error } = await supabase
        .from('profiles')
        .update({
          is_subscribed: false,
          stripe_subscription_id: null,
          subscription_cancel_at_period_end: false,
          subscription_current_period_end: null,
        })
        .eq('id', userId)

      if (error) console.error('[stripe/webhook] customer.subscription.deleted update failed:', error, { userId })
      break
    }
  }

  return NextResponse.json({ received: true })
}
