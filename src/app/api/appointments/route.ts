import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { isSubscriptionActive } from '@/lib/subscription'
import { NOTE_MAX_LENGTH, validateSlot } from '@/lib/appointments'
import { NextResponse } from 'next/server'

// Postgres の排他制約違反（DB側の二重予約防止制約に引っかかった場合）
const EXCLUSION_VIOLATION = '23P01'

// 利用者が予約を作成する。掲載条件・枠の妥当性・重複をサーバー側で確認する。
export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  const employeeId = body?.employeeId
  const note = typeof body?.note === 'string' ? body.note.trim() : ''

  if (typeof employeeId !== 'string') {
    return NextResponse.json({ error: '予約先が指定されていません' }, { status: 400 })
  }
  if (note.length > NOTE_MAX_LENGTH) {
    return NextResponse.json({ error: `備考は${NOTE_MAX_LENGTH}文字以内で入力してください` }, { status: 400 })
  }

  const slot = validateSlot(body?.startsAt)
  if (!slot.ok) return NextResponse.json({ error: slot.reason }, { status: 400 })

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'ログインしてください' }, { status: 401 })
  if (user.id === employeeId) {
    return NextResponse.json({ error: '自分自身は予約できません' }, { status: 400 })
  }

  // 予約先が掲載中のセラピストか（一覧・詳細ページと同じ条件）
  const { data: employee } = await supabase
    .from('profiles')
    .select('id, is_subscribed, subscription_cancel_at_period_end, subscription_current_period_end')
    .eq('id', employeeId)
    .eq('role', 'employee')
    .eq('is_public', true)
    .eq('is_subscribed', true)
    .single()

  if (!employee || !isSubscriptionActive(employee)) {
    return NextResponse.json({ error: 'このセラピストは現在予約を受け付けていません' }, { status: 404 })
  }

  // 他の利用者の予約はRLSで見えない可能性があるため、重複確認はサービスロールで行う
  const { data: conflicts, error: conflictError } = await createAdminClient()
    .from('appointments')
    .select('id')
    .eq('employee_id', employeeId)
    .in('status', ['pending', 'confirmed'])
    .lt('starts_at', slot.endsAt.toISOString())
    .gt('ends_at', slot.startsAt.toISOString())
    .limit(1)

  if (conflictError) {
    console.error('[appointments] conflict check failed:', conflictError)
    return NextResponse.json({ error: '予約の作成に失敗しました' }, { status: 500 })
  }
  if (conflicts && conflicts.length > 0) {
    return NextResponse.json({ error: 'この時間はすでに予約が入っています' }, { status: 409 })
  }

  const { error } = await supabase.from('appointments').insert({
    employee_id: employeeId,
    user_id: user.id,
    starts_at: slot.startsAt.toISOString(),
    ends_at: slot.endsAt.toISOString(),
    note,
    status: 'pending',
  })

  if (error) {
    if (error.code === EXCLUSION_VIOLATION) {
      return NextResponse.json({ error: 'この時間はすでに予約が入っています' }, { status: 409 })
    }
    console.error('[appointments] insert failed:', error)
    return NextResponse.json({ error: '予約の作成に失敗しました' }, { status: 500 })
  }

  return NextResponse.json({ ok: true }, { status: 201 })
}
