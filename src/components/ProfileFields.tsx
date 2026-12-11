'use client'
import { useEffect, useRef, useState } from 'react'

type Props = {
  region: string
  age: string
  phone: string
  jobTitle: string
  email: string
  gender: string
  therapistYears: string
  showJobTitle: boolean
  showTherapistFields: boolean
  onChange: (field: string, value: string) => void
}

const REGION_GROUPS = [
  {
    label: '札幌市',
    areas: [
      '札幌市中央区', '札幌市北区', '札幌市東区', '札幌市白石区',
      '札幌市厚別区', '札幌市豊平区', '札幌市清田区', '札幌市南区',
      '札幌市西区', '札幌市手稲区',
    ],
  },
  {
    label: '隣接市',
    areas: ['小樽市', '江別市', '千歳市', '恵庭市', '北広島市', '石狩市'],
  },
]

function RegionSelect({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between gap-2 border rounded-lg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-accent-300 focus:border-accent-400 bg-white"
      >
        <span className={value ? '' : 'text-gray-400'}>{value || '選択してください'}</span>
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none"
          className={`shrink-0 transition-transform ${open ? 'rotate-180' : ''}`}>
          <path d="M2 4L6 8L10 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      </button>

      {open && (
        <div className="absolute left-0 top-full mt-1 w-full max-h-60 overflow-y-auto border rounded-xl bg-white shadow-lg z-20">
          {REGION_GROUPS.map((group) => (
            <div key={group.label}>
              <p className="px-3 pt-2 pb-1 text-xs text-gray-400">{group.label}</p>
              {group.areas.map((area) => (
                <button
                  key={area}
                  type="button"
                  onClick={() => {
                    onChange(area)
                    setOpen(false)
                  }}
                  className={`w-full text-left px-4 py-2 text-sm transition ${
                    area === value ? 'bg-accent-50 text-accent-800 font-medium' : 'hover:bg-gray-50'
                  }`}
                >
                  {area}
                </button>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default function ProfileFields({
  region, age, phone, jobTitle, email,
  gender, therapistYears,
  showJobTitle, showTherapistFields, onChange,
}: Props) {
  return (
    <div className="flex flex-col gap-5">

      {/* メールアドレス（読み取り専用） */}
      <div className="flex flex-col gap-1">
        <label className="text-sm text-gray-600">メールアドレス</label>
        <input
          type="email"
          value={email}
          disabled
          className="border rounded-lg px-3 py-2 text-sm bg-gray-50 text-gray-400 cursor-not-allowed"
        />
      </div>

      {/* 電話番号 */}
      <div className="flex flex-col gap-1">
        <label className="text-sm text-gray-600">
          電話番号 <span className="text-red-400">*</span>
        </label>
        <input
          type="tel"
          required
          value={phone}
          onChange={(e) => onChange('phone', e.target.value)}
          placeholder="090-1234-5678"
          className="border rounded-lg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-accent-300 focus:border-accent-400"
        />
      </div>

      {/* 地域 */}
      <div className="flex flex-col gap-1">
        <label className="text-sm text-gray-600">
          サービスを利用する地域 <span className="text-red-400">*</span>
        </label>
        <RegionSelect value={region} onChange={(value) => onChange('region', value)} />
      </div>

      {/* 年齢 */}
      <div className="flex flex-col gap-1">
        <label className="text-sm text-gray-600">年齢</label>
        <input
          type="number"
          min={0}
          max={120}
          value={age}
          onChange={(e) => onChange('age', e.target.value)}
          placeholder="30"
          className="border rounded-lg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-accent-300 focus:border-accent-400"
        />
      </div>

      {/* 性別 */}
      <div className="flex flex-col gap-1">
        <label className="text-sm text-gray-600">性別</label>
        <select
          value={gender}
          onChange={(e) => onChange('gender', e.target.value)}
          className="border rounded-lg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-accent-300 focus:border-accent-400 bg-white"
        >
          <option value="">選択しない</option>
          <option value="male">男性</option>
          <option value="female">女性</option>
          <option value="other">その他</option>
        </select>
      </div>

      {/* 肩書き */}
      {showJobTitle && (
        <div className="flex flex-col gap-1">
          <label className="text-sm text-gray-600">肩書き</label>
          <input
            type="text"
            value={jobTitle}
            onChange={(e) => onChange('jobTitle', e.target.value)}
            placeholder="セラピスト"
            className="border rounded-lg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-accent-300 focus:border-accent-400"
          />
        </div>
      )}

      {/* セラピスト歴 */}
      {showTherapistFields && (
        <div className="flex flex-col gap-1">
          <label className="text-sm text-gray-600">セラピスト歴（年）</label>
          <input
            type="number"
            min={0}
            value={therapistYears}
            onChange={(e) => onChange('therapistYears', e.target.value)}
            placeholder="5"
            className="border rounded-lg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-accent-300 focus:border-accent-400"
          />
        </div>
      )}
    </div>
  )
}
