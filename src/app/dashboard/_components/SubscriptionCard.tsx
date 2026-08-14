'use client'
import { useState } from 'react'

type Props = {
  initialIsSubscribed: boolean
}

export default function SubscriptionCard({ initialIsSubscribed }: Props) {
  const [isSubscribed, setIsSubscribed] = useState(initialIsSubscribed)
  const [loading, setLoading] = useState(false)

  async function updateSubscription(next: boolean) {
    setLoading(true)
    const res = await fetch('/api/subscription', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ subscribed: next }),
    })
    if (res.ok) {
      setIsSubscribed(next)
    } else {
      alert(next ? '加入に失敗しました。もう一度お試しください。' : '解除に失敗しました。もう一度お試しください。')
    }
    setLoading(false)
  }

  function handleClick() {
    if (isSubscribed) {
      if (confirm('サブスクリプションを解除しますか？セラピスト一覧から掲載が外れます。')) {
        updateSubscription(false)
      }
    } else {
      updateSubscription(true)
    }
  }

  return (
    <div className="p-6 border rounded-xl space-y-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-medium">掲載プラン</p>
          <p className="text-sm text-gray-500 mt-0.5">
            加入するとセラピスト一覧ページにプロフィールが掲載されます
          </p>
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

      <button
        onClick={handleClick}
        disabled={loading}
        className={`w-full py-2.5 rounded-lg text-sm font-medium transition-colors ${
          isSubscribed
            ? 'border border-gray-300 text-gray-600 hover:bg-gray-50'
            : 'bg-black text-white hover:bg-gray-800'
        }`}
      >
        {loading
          ? '処理中...'
          : isSubscribed
          ? 'サブスクリプションを解除する'
          : 'サブスクリプションに加入する'}
      </button>
    </div>
  )
}
