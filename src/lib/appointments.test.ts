import { describe, expect, it } from 'vitest'
import { overlaps, validateSlot } from './appointments'

const now = new Date('2026-12-11T00:00:00Z') // 日本時間 12/11 9:00

describe('validateSlot', () => {
  it('日本時間の営業時間内・30分刻みの未来日時を受け付ける', () => {
    const r = validateSlot('2026-12-12T10:30:00+09:00', now)
    expect(r.ok).toBe(true)
    if (r.ok) expect(r.endsAt.toISOString()).toBe('2026-12-12T02:00:00.000Z')
  })

  it('最終枠（17:30開始）は受け付け、18:00開始は受け付けない', () => {
    expect(validateSlot('2026-12-12T17:30:00+09:00', now).ok).toBe(true)
    expect(validateSlot('2026-12-12T18:00:00+09:00', now).ok).toBe(false)
  })

  it('営業時間前・30分刻みでない・過去・不正な値を拒否する', () => {
    expect(validateSlot('2026-12-12T08:30:00+09:00', now).ok).toBe(false)
    expect(validateSlot('2026-12-12T10:15:00+09:00', now).ok).toBe(false)
    expect(validateSlot('2026-12-10T10:00:00+09:00', now).ok).toBe(false)
    expect(validateSlot('not-a-date', now).ok).toBe(false)
    expect(validateSlot(undefined, now).ok).toBe(false)
  })
})

describe('overlaps', () => {
  const a = { starts_at: '2026-12-12T01:00:00Z', ends_at: '2026-12-12T01:30:00Z' }
  it('重なる枠を検出する', () => {
    expect(overlaps(a, { starts_at: '2026-12-12T01:15:00Z', ends_at: '2026-12-12T01:45:00Z' })).toBe(true)
  })
  it('隣接する枠は重ならない', () => {
    expect(overlaps(a, { starts_at: '2026-12-12T01:30:00Z', ends_at: '2026-12-12T02:00:00Z' })).toBe(false)
  })
})
