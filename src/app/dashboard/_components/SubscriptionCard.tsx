'use client'
import { useState } from 'react'

type Props = {
  initialIsSubscribed: boolean
  initialCancelAtPeriodEnd: boolean
  currentPeriodEnd: string | null
}

export default function SubscriptionCard({
  initialIsSubscribed,
  initialCancelAtPeriodEnd,
  currentPeriodEnd,
}: Props) {
  const [isSubscribed, setIsSubscribed] = useState(initialIsSubscribed)
  const [cancelAtPeriodEnd, setCancelAtPeriodEnd] = useState(initialCancelAtPeriodEnd)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function startCheckout() {
    setLoading(true)
    setError('')
    const res = await fetch('/api/subscription/checkout', { method: 'POST' }).catch(() => null)
    if (res?.ok) {
      const { url } = await res.json()
      window.location.href = url
      return
    }
    setError('加入に失敗しました。もう一度お試しください。')
    setLoading(false)
  }

  async function updateCancelAtPeriodEnd(next: boolean) {
    setLoading(true)
    setError('')
    const res = await fetch('/api/subscription/cancel', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ cancelAtPeriodEnd: next }),
    }).catch(() => null)
    if (res?.ok) {
      setCancelAtPeriodEnd(next)
    } else {
      setError(next ? '解除に失敗しました。もう一度お試しください。' : '解約の取り消しに失敗しました。もう一度お試しください。')
    }
    setLoading(false)
  }

  function handleCancelClick() {
    if (confirm('サブスクリプションを解除しますか？期間終了後、セラピスト一覧から掲載が外れます。')) {
      updateCancelAtPeriodEnd(true)
    }
  }

  const periodEndLabel = currentPeriodEnd
    ? new Date(currentPeriodEnd).toLocaleDateString('ja-JP', {
        year: 'numeric', month: 'long', day: 'numeric',
      })
    : null

  return (
    <div className="p-6 border rounded-xl space-y-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-medium">掲載プラン</p>
          <p className="text-sm text-gray-500 mt-0.5">
            {isSubscribed
              ? '加入するとセラピスト一覧ページにプロフィールが掲載されます'
              : '月額プランに加入するとセラピスト一覧ページにプロフィールが掲載されます'}
          </p>
          {isSubscribed && cancelAtPeriodEnd && periodEndLabel && (
            <p className="text-sm text-amber-600 mt-1">
              {periodEndLabel} まで有効（解約予定）
            </p>
          )}
        </div>
        <span
          className={`shrink-0 text-xs font-medium px-2.5 py-1 rounded-full ${
            isSubscribed
              ? 'bg-green-100 text-green-700'
              : 'bg-gray-100 text-gray-500'
          }`}
        >
          {isSubscribed ? '掲載中' : '未加入'}
        </span>
      </div>

      {error && (
        <p role="alert" className="text-sm text-red-600">{error}</p>
      )}

      {!isSubscribed && (
        <button
          onClick={startCheckout}
          disabled={loading}
          className="w-full py-2.5 rounded-lg text-sm font-medium transition-colors bg-accent-600 text-white hover:bg-accent-700"
        >
          {loading ? '処理中...' : 'サブスクリプションに加入する'}
        </button>
      )}

      {isSubscribed && !cancelAtPeriodEnd && (
        <button
          onClick={handleCancelClick}
          disabled={loading}
          className="w-full py-2.5 rounded-lg text-sm font-medium transition-colors border border-gray-300 text-gray-600 hover:bg-gray-50"
        >
          {loading ? '処理中...' : 'サブスクリプションを解除する'}
        </button>
      )}

      {isSubscribed && cancelAtPeriodEnd && (
        <button
          onClick={() => updateCancelAtPeriodEnd(false)}
          disabled={loading}
          className="w-full py-2.5 rounded-lg text-sm font-medium transition-colors border border-gray-300 text-gray-600 hover:bg-gray-50"
        >
          {loading ? '処理中...' : '解約を取り消す'}
        </button>
      )}
    </div>
  )
}
