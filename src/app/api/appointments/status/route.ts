import { createClient } from '@/lib/supabase/server'
import { sendAppointmentConfirmedMail } from '@/lib/mail'
import { NextResponse } from 'next/server'

const NEXT_STATUSES = ['confirmed', 'cancelled'] as const
type NextStatus = (typeof NEXT_STATUSES)[number]

function isNextStatus(value: unknown): value is NextStatus {
  return typeof value === 'string' && (NEXT_STATUSES as readonly string[]).includes(value)
}

// 予約のステータスを担当セラピストが「確定」または「キャンセル」に変更する。
// 権限確認・状態遷移の検証・確定メール送信をすべてサーバー側で行う。
export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  const appointmentId = body?.appointmentId
  const status = body?.status

  if (typeof appointmentId !== 'string' || !isNextStatus(status)) {
    return NextResponse.json({ error: 'Bad request' }, { status: 400 })
  }

  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { data: apt } = await supabase
    .from('appointments')
    .select(`
      id, employee_id, status, starts_at, ends_at, note,
      employee:employee_id(display_name),
      user:user_id(display_name)
    `)
    .eq('id', appointmentId)
    .single()

  if (!apt) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  // 予約の担当セラピスト本人のみ操作できる
  if (apt.employee_id !== user.id) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  // 確認待ちの予約だけが確定・キャンセルの対象
  if (apt.status !== 'pending') {
    return NextResponse.json({ error: 'Already processed' }, { status: 409 })
  }

  // status='pending' を条件に含め、同時操作で二重に更新されないようにする
  const { data: updated, error } = await supabase
    .from('appointments')
    .update({ status })
    .eq('id', appointmentId)
    .eq('employee_id', user.id)
    .eq('status', 'pending')
    .select('id')

  if (error) {
    console.error('[appointments/status] update failed:', error, { appointmentId })
    return NextResponse.json({ error: 'Update failed' }, { status: 500 })
  }
  if (!updated || updated.length === 0) {
    return NextResponse.json({ error: 'Already processed' }, { status: 409 })
  }

  if (status === 'confirmed') {
    // 利用者のメールアドレスを取得（auth.usersはサービスロールが必要なのでSQL経由）
    const { data: email } = await supabase
      .rpc('get_user_email_by_appointment', { appointment_id: appointmentId })

    if (typeof email === 'string' && email) {
      try {
        await sendAppointmentConfirmedMail({
          to: email,
          employeeName: (apt.employee as { display_name?: string } | null)?.display_name ?? '',
          userName: (apt.user as { display_name?: string } | null)?.display_name ?? '',
          startsAt: apt.starts_at,
          endsAt: apt.ends_at,
          note: apt.note,
        })
      } catch (err) {
        // 予約自体は確定済みなので、メール失敗はログに残して成功として返す
        console.error('[appointments/status] mail failed:', err, { appointmentId })
      }
    }
  }

  return NextResponse.json({ ok: true, status })
}
