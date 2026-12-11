// 業務委託（契約セラピスト）応募フォームの入力検証

export const STREAMING_OPTIONS = {
  yes: '配信もやってみたい',
  maybe: '興味はあるが未定',
  no: '施術のみ希望',
} as const

export type StreamingInterest = keyof typeof STREAMING_OPTIONS

export type PartnerApplication = {
  name: string
  age: number
  email: string
  phone: string
  area: string
  experience: string
  streaming: StreamingInterest
  message: string
}

export const MESSAGE_MAX_LENGTH = 1000
const SHORT_MAX_LENGTH = 100

type Result = { ok: true; value: PartnerApplication } | { ok: false; reason: string }

function str(v: unknown): string {
  return typeof v === 'string' ? v.trim() : ''
}

export function validatePartnerApplication(body: unknown): Result {
  const b = (body ?? {}) as Record<string, unknown>

  const name = str(b.name)
  const email = str(b.email)
  const phone = str(b.phone)
  const area = str(b.area)
  const experience = str(b.experience)
  const message = str(b.message)
  const streaming = str(b.streaming)
  const age = Number(str(b.age))

  if (!name) return { ok: false, reason: 'お名前を入力してください' }
  if (!Number.isInteger(age) || age <= 0 || age > 120) {
    return { ok: false, reason: '年齢を正しく入力してください' }
  }
  if (age < 18) return { ok: false, reason: '18歳未満の方はご応募いただけません' }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, reason: 'メールアドレスを正しく入力してください' }
  }
  if (!/^[0-9+\-() ]{10,20}$/.test(phone)) {
    return { ok: false, reason: '電話番号を正しく入力してください' }
  }
  if (!(streaming in STREAMING_OPTIONS)) {
    return { ok: false, reason: '配信へのご興味を選択してください' }
  }
  if ([name, email, phone, area, experience].some((v) => v.length > SHORT_MAX_LENGTH)) {
    return { ok: false, reason: `各項目は${SHORT_MAX_LENGTH}文字以内で入力してください` }
  }
  if (message.length > MESSAGE_MAX_LENGTH) {
    return { ok: false, reason: `自己PR・ご質問は${MESSAGE_MAX_LENGTH}文字以内で入力してください` }
  }
  if (b.agree !== true) {
    return { ok: false, reason: '利用規約への同意が必要です' }
  }

  return {
    ok: true,
    value: { name, age, email, phone, area, experience, streaming: streaming as StreamingInterest, message },
  }
}
