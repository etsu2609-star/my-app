import { NextResponse } from 'next/server'
import { validatePartnerApplication } from '@/lib/partnerApplication'
import { sendPartnerApplicationMail } from '@/lib/mail'

// 業務委託（契約セラピスト）の応募を受け付け、運営宛てにメールで通知する
export async function POST(request: Request) {
  const body = await request.json().catch(() => null)

  // ボット対策: 画面に表示しない入力欄に値が入っていたら、成功したふりをして破棄する
  if (body && typeof body.website === 'string' && body.website !== '') {
    return NextResponse.json({ ok: true })
  }

  const result = validatePartnerApplication(body)
  if (!result.ok) return NextResponse.json({ error: result.reason }, { status: 400 })

  try {
    await sendPartnerApplicationMail(result.value)
  } catch (e) {
    console.error('[recruit/apply] send failed:', e)
    return NextResponse.json(
      { error: '送信に失敗しました。時間をおいて再度お試しください' },
      { status: 500 },
    )
  }

  return NextResponse.json({ ok: true })
}
