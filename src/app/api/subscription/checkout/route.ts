import { createClient } from '@/lib/supabase/server'
import { stripe, SUBSCRIPTION_PRICE_JPY } from '@/lib/stripe'
import { NextResponse } from 'next/server'

export async function POST() {
  if (!process.env.STRIPE_SECRET_KEY) {
    console.error('[subscription/checkout] STRIPE_SECRET_KEY is not set')
    return NextResponse.json({ error: 'Stripeが設定されていません' }, { status: 500 })
  }

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { data: profile } = await supabase
    .from('profiles')
    .select('stripe_customer_id')
    .eq('id', user.id)
    .single()

  let customerId = profile?.stripe_customer_id ?? null

  try {
    if (!customerId) {
      const customer = await stripe.customers.create({
        email: user.email ?? undefined,
        metadata: { user_id: user.id },
      })
      customerId = customer.id

      const { error } = await supabase
        .from('profiles')
        .update({ stripe_customer_id: customerId })
        .eq('id', user.id)

      if (error) {
        console.error('[subscription/checkout] failed to save customer id:', error, { userId: user.id })
        return NextResponse.json({ error: 'Failed to start checkout' }, { status: 500 })
      }
    }

    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'

    const session = await stripe.checkout.sessions.create({
      mode: 'subscription',
      customer: customerId,
      client_reference_id: user.id,
      line_items: [
        {
          price_data: {
            currency: 'jpy',
            product_data: { name: '掲載プラン' },
            unit_amount: SUBSCRIPTION_PRICE_JPY,
            recurring: { interval: 'month' },
          },
          quantity: 1,
        },
      ],
      subscription_data: {
        metadata: { user_id: user.id },
      },
      success_url: `${siteUrl}/dashboard?checkout=success`,
      cancel_url: `${siteUrl}/dashboard?checkout=cancelled`,
    })

    if (!session.url) {
      console.error('[subscription/checkout] session created without url', { userId: user.id })
      return NextResponse.json({ error: 'Failed to start checkout' }, { status: 500 })
    }

    return NextResponse.json({ url: session.url })
  } catch (err) {
    console.error('[subscription/checkout] stripe error:', err, { userId: user.id })
    return NextResponse.json({ error: 'Failed to start checkout' }, { status: 500 })
  }
}
