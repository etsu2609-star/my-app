'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { CLOSE_HOUR, NOTE_MAX_LENGTH, OPEN_HOUR, SLOT_MINUTES, overlaps } from '@/lib/appointments'

type Slot = { starts_at: string; ends_at: string }

type Props = {
  employeeId: string
  existingSlots: Slot[]
}

// 30分刻みの時間帯を生成（日本時間）
function generateTimeSlots() {
  const slots = []
  for (let m = OPEN_HOUR * 60; m + SLOT_MINUTES <= CLOSE_HOUR * 60; m += SLOT_MINUTES) {
    slots.push(`${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`)
  }
  return slots
}

// 日付と時刻を日本時間として解釈する（端末のタイムゾーンに左右されないように）
function toJstDate(date: string, time: string) {
  return new Date(`${date}T${time}:00+09:00`)
}

function isSlotUnavailable(date: string, time: string, existingSlots: Slot[]) {
  if (!date || !time) return false
  const start = toJstDate(date, time)
  if (start.getTime() <= Date.now()) return true
  const end = new Date(start.getTime() + SLOT_MINUTES * 60 * 1000)
  return existingSlots.some((s) => overlaps({ starts_at: start, ends_at: end }, s))
}

// 今日以降の日付のみ選択可（input[type=date]のmin用、日本時間の今日）
function todayString() {
  return new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Tokyo' })
}

export default function AppointmentForm({ employeeId, existingSlots }: Props) {
  const router = useRouter()

  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [note, setNote] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const timeSlots = generateTimeSlots()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!date || !time) return
    setError('')
    setLoading(true)

    const res = await fetch('/api/appointments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        employeeId,
        startsAt: toJstDate(date, time).toISOString(),
        note,
      }),
    }).catch(() => null)

    if (!res?.ok) {
      const data = await res?.json().catch(() => null)
      setError(data?.error ?? '予約の作成に失敗しました。もう一度お試しください。')
      setLoading(false)
      if (res?.status === 409) {
        setTime('')
        router.refresh() // 埋まった枠を反映する
      }
      return
    }

    router.push('/appointments?created=1')
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">

      {/* 日付選択 */}
      <div className="flex flex-col gap-1">
        <label className="text-sm text-gray-600">日付</label>
        <input
          type="date"
          required
          min={todayString()}
          value={date}
          onChange={(e) => { setDate(e.target.value); setTime('') }}
          className="border rounded-lg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-accent-300 focus:border-accent-400"
        />
      </div>

      {/* 時間選択 */}
      {date && (
        <div className="flex flex-col gap-2">
          <label className="text-sm text-gray-600">時間（30分単位）</label>
          <div className="grid grid-cols-4 gap-2">
            {timeSlots.map((slot) => {
              const taken = isSlotUnavailable(date, slot, existingSlots)
              const selected = time === slot
              return (
                <button
                  key={slot}
                  type="button"
                  disabled={taken}
                  onClick={() => setTime(slot)}
                  className={`py-2 rounded-lg text-sm border transition ${
                    taken
                      ? 'bg-gray-100 text-gray-300 cursor-not-allowed border-gray-100'
                      : selected
                      ? 'bg-accent-600 text-white border-accent-600'
                      : 'hover:border-gray-400'
                  }`}
                >
                  {slot}
                </button>
              )
            })}
          </div>
        </div>
      )}

      {/* 備考 */}
      <div className="flex flex-col gap-1">
        <label className="text-sm text-gray-600">備考（任意）</label>
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          rows={3}
          maxLength={NOTE_MAX_LENGTH}
          placeholder="相談内容など"
          className="border rounded-lg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-accent-300 focus:border-accent-400 resize-none"
        />
      </div>

      {error && <p className="text-sm text-red-500">{error}</p>}

      <button
        type="submit"
        disabled={!date || !time || loading}
        className="py-3 bg-accent-600 text-white rounded-xl font-medium hover:bg-accent-700 disabled:opacity-30 transition"
      >
        {loading ? '送信中...' : '予約を確定する'}
      </button>
    </form>
  )
}