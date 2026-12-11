import { describe, expect, it, vi } from 'vitest'

vi.mock('@/lib/stripe', () => ({ stripe: {} }))
vi.mock('@/lib/supabase/admin', () => ({ createAdminClient: vi.fn() }))

const { isSubscriptionActive } = await import('./subscription')

const past = new Date(Date.now() - 60_000).toISOString()
const future = new Date(Date.now() + 60_000).toISOString()

describe('isSubscriptionActive', () => {
  it('未加入は掲載しない', () => {
    expect(isSubscriptionActive({ is_subscribed: false, subscription_cancel_at_period_end: false, subscription_current_period_end: null })).toBe(false)
  })
  it('加入中は掲載する', () => {
    expect(isSubscriptionActive({ is_subscribed: true, subscription_cancel_at_period_end: false, subscription_current_period_end: past })).toBe(true)
  })
  it('解約予定でも期間内なら掲載する', () => {
    expect(isSubscriptionActive({ is_subscribed: true, subscription_cancel_at_period_end: true, subscription_current_period_end: future })).toBe(true)
  })
  it('解約予定で期間終了済みなら掲載しない', () => {
    expect(isSubscriptionActive({ is_subscribed: true, subscription_cancel_at_period_end: true, subscription_current_period_end: past })).toBe(false)
  })
})
