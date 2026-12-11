'use client'
import { useState } from 'react'
import Image from 'next/image'
import ContactButtons from './ContactButtons'
import MenuTabs from './MenuTabs'
import type { Profile, Menu, Tag } from '@/types'
import styles from "./ProfileTabs.module.css";

type Props = {
  employee: Profile
  menus: Menu[]
  tags: Tag[]
  currentUserId: string | null
}

const genderLabel: Record<string, string> = {
  male: '男性',
  female: '女性',
  other: 'その他',
}

export default function ProfileTabs({ employee, menus, tags, currentUserId }: Props) {
  const hasMenus = menus.length > 0
  const [activeTab, setActiveTab] = useState<'profile' | 'menu'>('profile')

  return (
    <div className="min-h-[calc(100vh-57px)] bg-gray-200">
      {/* タブ */}
      <div className="border-b border-gray-300">
        <div className="max-w-2xl mx-auto flex px-6">
          <button
            onClick={() => setActiveTab('profile')}
            className={`px-4 py-3 text-sm font-medium border-b-2 -mb-px transition ${
              activeTab === 'profile'
                ? 'border-accent-600 text-accent-700'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            プロフィール
          </button>
          {hasMenus && (
            <button
              onClick={() => setActiveTab('menu')}
              className={`px-4 py-3 text-sm font-medium border-b-2 -mb-px transition ${
                activeTab === 'menu'
                  ? 'border-accent-600 text-accent-700'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              メニュー
            </button>
          )}
        </div>
      </div>

      <main className="max-w-2xl mx-auto px-6 py-10">
        <div className="bg-background rounded-2xl shadow-sm overflow-hidden">
          {activeTab === 'profile' ? (
            <>
              {/* バナー */}
              <div className="relative h-32 sm:h-40 bg-gray-200">
                {employee.banner_url && (
                  <Image
                    src={employee.banner_url}
                    alt=""
                    fill
                    className="object-cover"
                  />
                )}
              </div>

              <div className="relative px-6 sm:px-8 pb-8">
                {/* アイコン・ニックネーム */}
                <div className="flex items-end gap-5 -mt-10 sm:-mt-12 mb-8">
                  <div className="relative w-24 h-24 rounded-full overflow-hidden bg-gray-100 ring-4 ring-background shrink-0">
                    {employee.avatar_url ? (
                      <Image
                        src={employee.avatar_url}
                        alt={employee.display_name}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-3xl text-gray-400">
                        {employee.display_name[0]}
                      </div>
                    )}
                  </div>
                  <div className={`pb-1 ${styles["pb-1"]}`}>
                    <h1 className="text-2xl font-medium text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)]">{employee.display_name}</h1>
                    {employee.job_title && (
                      <p className="text-gray-500 mt-1">{employee.job_title}</p>
                    )}
                    {employee.region && (
                      <p className="text-sm text-gray-400 mt-1">{employee.region}</p>
                    )}
                  </div>
                </div>

                {/* 基本情報 */}
                <section className="mb-8">
                  <h2 className="text-xs font-medium text-gray-400 uppercase tracking-wide mb-3">
                    基本情報
                  </h2>
                  <div className="flex flex-col gap-2">
                    {employee.age && (
                      <InfoRow label="年齢" value={`${employee.age}歳`} />
                    )}
                    {employee.gender && (
                      <InfoRow label="性別" value={genderLabel[employee.gender] ?? ''} />
                    )}
                    {employee.therapist_years != null && (
                      <InfoRow label="セラピスト歴" value={`${employee.therapist_years}年`} />
                    )}
                    {employee.region && (
                      <InfoRow label="対応地域" value={employee.region} />
                    )}
                  </div>
                </section>

                {/* タグ */}
                {tags.length > 0 && (
                  <section className="mb-8">
                    <div className="flex flex-wrap gap-2">
                      {tags.map((tag) => (
                        <span
                          key={tag.id}
                          className={`tag ${styles["tag"]}`}
                        >
                          {tag.name}
                        </span>
                      ))}
                    </div>
                  </section>
                )}

                {/* 自己紹介 */}
                {employee.bio && (
                  <section className="mb-8">
                    <h2 className="text-xs font-medium text-gray-400 uppercase tracking-wide mb-3">
                      自己紹介
                    </h2>
                    <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                      {employee.bio}
                    </p>
                  </section>
                )}

                {/* コンタクトボタン */}
                <ContactButtons employee={employee} currentUserId={currentUserId} />
              </div>
            </>
          ) : (
            <div className="p-6 sm:p-8">
              <MenuTabs menus={menus} />
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex gap-4 text-sm">
      <span className="text-gray-400 w-24 shrink-0">{label}</span>
      <span className="text-gray-700">{value}</span>
    </div>
  )
}
