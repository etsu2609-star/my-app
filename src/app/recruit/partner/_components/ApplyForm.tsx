'use client'
import { useState } from 'react'
import Link from 'next/link'
import { MESSAGE_MAX_LENGTH, STREAMING_OPTIONS } from '@/lib/partnerApplication'

const inputClass =
  'w-full px-4 py-3 rounded-xl border border-[#e2d8cb] bg-white text-[15px] focus:outline-none focus:border-accent-500 focus:ring-2 focus:ring-accent-100 transition'

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-sm font-bold">
        {label}
        {required ? (
          <span className="ml-2 text-[11px] px-1.5 py-0.5 rounded bg-accent-500 text-white align-middle">必須</span>
        ) : (
          <span className="ml-2 text-[11px] text-gray-400 align-middle">任意</span>
        )}
      </span>
      {children}
    </label>
  )
}

export default function ApplyForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'done'>('idle')
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError(null)
    setStatus('sending')

    const fd = new FormData(e.currentTarget)
    const body = { ...Object.fromEntries(fd.entries()), agree: fd.get('agree') === 'on' }

    try {
      const res = await fetch('/api/recruit/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      const json = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(json.error ?? '送信に失敗しました')
      setStatus('done')
    } catch (err) {
      setError(err instanceof Error ? err.message : '送信に失敗しました')
      setStatus('idle')
    }
  }

  if (status === 'done') {
    return (
      <div className="bg-white rounded-3xl p-8 lg:p-12 text-center flex flex-col gap-4 border border-[#ece4d9]">
        <p className="text-xl font-bold">ご応募ありがとうございます。</p>
        <p className="text-sm leading-loose text-gray-600">
          内容を確認のうえ、担当者よりご入力いただいたメールアドレスまたはお電話にご連絡いたします。
          <br className="hidden sm:inline" />
          数日経っても連絡がない場合は、お手数ですが再度ご応募ください。
        </p>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-3xl p-6 sm:p-10 lg:p-12 flex flex-col gap-6 border border-[#ece4d9] shadow-[0_24px_56px_rgba(43,36,29,0.08)]"
    >
      <div className="grid sm:grid-cols-2 gap-6">
        <Field label="お名前" required>
          <input name="name" required maxLength={100} autoComplete="name" className={inputClass} />
        </Field>
        <Field label="年齢" required>
          <input name="age" type="number" required min={18} max={120} inputMode="numeric" className={inputClass} />
        </Field>
        <Field label="メールアドレス" required>
          <input name="email" type="email" required maxLength={100} autoComplete="email" className={inputClass} />
        </Field>
        <Field label="電話番号" required>
          <input name="phone" type="tel" required maxLength={20} autoComplete="tel" placeholder="090-1234-5678" className={inputClass} />
        </Field>
        <Field label="活動希望エリア">
          <input name="area" maxLength={100} placeholder="例：札幌市中央区" className={inputClass} />
        </Field>
        <Field label="セラピスト歴">
          <input name="experience" maxLength={100} placeholder="例：3年／未経験" className={inputClass} />
        </Field>
      </div>

      <fieldset className="flex flex-col gap-3">
        <legend className="text-sm font-bold mb-2">
          配信について
          <span className="ml-2 text-[11px] px-1.5 py-0.5 rounded bg-accent-500 text-white align-middle">必須</span>
        </legend>
        <div className="flex flex-col sm:flex-row gap-2.5">
          {Object.entries(STREAMING_OPTIONS).map(([value, label]) => (
            <label
              key={value}
              className="flex-1 flex items-center gap-2.5 px-4 py-3 rounded-xl border border-[#e2d8cb] text-sm cursor-pointer has-[:checked]:border-accent-500 has-[:checked]:bg-accent-50 transition"
            >
              <input type="radio" name="streaming" value={value} required className="accent-accent-500" />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      <Field label="自己PR・ご質問">
        <textarea name="message" rows={5} maxLength={MESSAGE_MAX_LENGTH} className={`${inputClass} resize-y`} />
      </Field>

      {/* ボット対策（画面には表示しない） */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <label className="flex items-start gap-3 text-sm">
        <input type="checkbox" name="agree" required className="mt-1 accent-accent-500" />
        <span>
          <Link href="/terms" target="_blank" className="underline underline-offset-4 hover:text-accent-600">利用規約</Link>
          に同意し、応募内容が採用連絡のために運営へ送信されることを承諾します。
        </span>
      </label>

      {error && (
        <p role="alert" className="text-sm text-red-600 bg-red-50 rounded-xl px-4 py-3">{error}</p>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="self-stretch sm:self-center px-12 py-4 bg-accent-500 text-white rounded-full font-bold hover:bg-accent-600 disabled:opacity-60 transition"
      >
        {status === 'sending' ? '送信中…' : 'この内容で応募する'}
      </button>
    </form>
  )
}
