import { stripe } from '@/lib/stripe'
import { createAdminClient } from '@/lib/supabase/admin'
import type { Profile } from '@/types'

type SubscriptionFields = Pick<
  Profile,
  'is_subscribed' | 'subscription_cancel_at_period_end' | 'subscription_current_period_end'
>

// 解約予定かつ期間終了日を過ぎているか。
// 本来はWebhook(customer.subscription.deleted)でis_subscribedがfalseになるが、
// Webhookが届かなかった場合でも期限切れを掲載中として扱わないための判定。
export function isSubscriptionExpired(profile: SubscriptionFields): boolean {
  if (!profile.is_subscribed || !profile.subscription_cancel_at_period_end) return false
  if (!profile.subscription_current_period_end) return false
  return new Date(profile.subscription_current_period_end).getTime() <= Date.now()
}

export function isSubscriptionActive(profile: SubscriptionFields): boolean {
  return profile.is_subscribed && !isSubscriptionExpired(profile)
}

// 期限切れのままDBに残っている場合、Stripeの実状態を確認してDBを同期する。
// 同期後のプロフィールを返す。
export async function syncExpiredSubscription<T extends SubscriptionFields & Pick<Profile, 'id' | 'stripe_subscription_id'>>(
  profile: T
): Promise<T> {
  if (!isSubscriptionExpired(profile)) return profile

  let ended = true
  if (profile.stripe_subscription_id && process.env.STRIPE_SECRET_KEY) {
    try {
      const subscription = await stripe.subscriptions.retrieve(profile.stripe_subscription_id)
      ended = subscription.status !== 'active' && subscription.status !== 'trialing'
    } catch (err) {
      // 存在しないサブスクリプション(削除済み等)は終了扱い、それ以外の通信エラーは同期を見送る
      const code = (err as { code?: string }).code
      if (code !== 'resource_missing') {
        console.error('[subscription/sync] stripe error:', err, { userId: profile.id })
        return profile
      }
    }
  }

  if (!ended) return profile

  const cleared = {
    is_subscribed: false,
    stripe_subscription_id: null,
    subscription_cancel_at_period_end: false,
    subscription_current_period_end: null,
  }

  const { error } = await createAdminClient()
    .from('profiles')
    .update(cleared)
    .eq('id', profile.id)

  if (error) {
    console.error('[subscription/sync] db update failed:', error, { userId: profile.id })
    return profile
  }

  return { ...profile, ...cleared }
}
