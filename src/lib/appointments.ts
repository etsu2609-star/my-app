// 予約枠のルール（フォームとAPIで共通）
export const SLOT_MINUTES = 30
export const OPEN_HOUR = 9 // 受付開始（日本時間）
export const CLOSE_HOUR = 18 // 受付終了（日本時間、この時刻ちょうどに終わる枠まで）
export const NOTE_MAX_LENGTH = 1000

const JST_OFFSET_MINUTES = 9 * 60

export type SlotValidation =
  | { ok: true; startsAt: Date; endsAt: Date }
  | { ok: false; reason: string }

// クライアントから受け取った開始日時が予約可能な枠かを検証する
export function validateSlot(startsAtIso: unknown, now: Date = new Date()): SlotValidation {
  if (typeof startsAtIso !== 'string') return { ok: false, reason: '日時が指定されていません' }

  const startsAt = new Date(startsAtIso)
  if (Number.isNaN(startsAt.getTime())) return { ok: false, reason: '日時の形式が正しくありません' }
  if (startsAt.getTime() <= now.getTime()) return { ok: false, reason: '過去の日時は予約できません' }

  // 日本時間での時・分で営業時間と30分刻みを確認する
  const jstMinutes =
    (startsAt.getUTCHours() * 60 + startsAt.getUTCMinutes() + JST_OFFSET_MINUTES) % (24 * 60)
  if (startsAt.getUTCSeconds() !== 0 || startsAt.getUTCMilliseconds() !== 0 || jstMinutes % SLOT_MINUTES !== 0) {
    return { ok: false, reason: '30分単位の時間を選んでください' }
  }
  if (jstMinutes < OPEN_HOUR * 60 || jstMinutes + SLOT_MINUTES > CLOSE_HOUR * 60) {
    return { ok: false, reason: '受付時間外です' }
  }

  const endsAt = new Date(startsAt.getTime() + SLOT_MINUTES * 60 * 1000)
  return { ok: true, startsAt, endsAt }
}

export function overlaps(
  a: { starts_at: string | Date; ends_at: string | Date },
  b: { starts_at: string | Date; ends_at: string | Date }
): boolean {
  return new Date(a.starts_at) < new Date(b.ends_at) && new Date(a.ends_at) > new Date(b.starts_at)
}
