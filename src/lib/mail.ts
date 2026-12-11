import { Resend } from 'resend'
import { STREAMING_OPTIONS, type PartnerApplication } from './partnerApplication'

type AppointmentMailProps = {
  to: string
  employeeName: string
  userName: string
  startsAt: string
  endsAt: string
  note?: string | null
}

// メールHTMLに埋め込む値は必ずエスケープする（利用者が入力した名前・備考を含むため）
export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

let resendClient: Resend | null = null

function getResend(): Resend {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) throw new Error('RESEND_API_KEY が設定されていません')
  resendClient ??= new Resend(apiKey)
  return resendClient
}

function getFromAddress(): string {
  // 本番では Resend で認証したドメインのアドレスを MAIL_FROM に設定する
  return process.env.MAIL_FROM ?? 'onboarding@resend.dev'
}

const TIME_ZONE = 'Asia/Tokyo'

export function buildAppointmentConfirmedHtml({
  employeeName,
  userName,
  startsAt,
  endsAt,
  note,
}: Omit<AppointmentMailProps, 'to'>): string {
  const start = new Date(startsAt)
  const end = new Date(endsAt)

  const dateStr = start.toLocaleDateString('ja-JP', {
    year: 'numeric', month: 'long', day: 'numeric', weekday: 'short', timeZone: TIME_ZONE,
  })
  const timeOpts = { hour: '2-digit', minute: '2-digit', timeZone: TIME_ZONE } as const
  const timeStr =
    start.toLocaleTimeString('ja-JP', timeOpts) + ' 〜 ' + end.toLocaleTimeString('ja-JP', timeOpts)

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? ''
  const noteHtml = note
    ? `<tr><td>備考</td><td>${escapeHtml(note).replace(/\r?\n/g, '<br>')}</td></tr>`
    : ''

  return `
      <p>${escapeHtml(userName)} 様</p>
      <p>以下の予約が確定しました。</p>
      <table>
        <tr><td>担当</td><td>${escapeHtml(employeeName)}</td></tr>
        <tr><td>日時</td><td>${escapeHtml(dateStr)}</td></tr>
        <tr><td>時間</td><td>${escapeHtml(timeStr)}</td></tr>
        ${noteHtml}
      </table>
      <p><a href="${escapeHtml(siteUrl)}/appointments">予約一覧を確認する</a></p>
    `
}

export async function sendAppointmentConfirmedMail(props: AppointmentMailProps) {
  const { error } = await getResend().emails.send({
    from: getFromAddress(),
    to: props.to,
    subject: '予約が確定しました',
    html: buildAppointmentConfirmedHtml(props),
  })
  if (error) throw new Error(`メール送信に失敗しました: ${error.message}`)
}

export function buildPartnerApplicationHtml(app: PartnerApplication): string {
  const rows: [string, string][] = [
    ['お名前', app.name],
    ['年齢', `${app.age}歳`],
    ['メールアドレス', app.email],
    ['電話番号', app.phone],
    ['活動希望エリア', app.area || '（未入力）'],
    ['セラピスト歴', app.experience || '（未入力）'],
    ['配信について', STREAMING_OPTIONS[app.streaming]],
  ]
  const message = app.message
    ? escapeHtml(app.message).replace(/\r?\n/g, '<br>')
    : '（未入力）'

  return `
      <p>業務委託（契約セラピスト）の応募がありました。</p>
      <table>
        ${rows.map(([k, v]) => `<tr><td>${k}</td><td>${escapeHtml(v)}</td></tr>`).join('\n        ')}
        <tr><td>自己PR・ご質問</td><td>${message}</td></tr>
      </table>
    `
}

// 応募内容を運営宛てに送る。返信は応募者へ直接届くよう replyTo を設定する。
export async function sendPartnerApplicationMail(app: PartnerApplication) {
  const to = process.env.RECRUIT_NOTIFY_EMAIL
  if (!to) throw new Error('RECRUIT_NOTIFY_EMAIL が設定されていません')

  const { error } = await getResend().emails.send({
    from: getFromAddress(),
    to,
    replyTo: app.email,
    subject: `【業務委託応募】${app.name} 様`,
    html: buildPartnerApplicationHtml(app),
  })
  if (error) throw new Error(`メール送信に失敗しました: ${error.message}`)
}
