'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import LogoutButton from './LogoutButton'
import UnreadBadge, { useUnreadCount } from './UnreadBadge'

type NavLink = {
  href: string
  label: string
  badge?: boolean
}

type Props = {
  isLoggedIn: boolean
  userId: string
  displayName: string | null
  isEmployee: boolean
  initialUnreadCount: number
}

export default function NavbarClient({ isLoggedIn, userId, displayName, isEmployee, initialUnreadCount }: Props) {
  const [open, setOpen] = useState(false)
  const unreadCount = useUnreadCount(initialUnreadCount, userId)

  useEffect(() => {
    if (!open) return

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', handleKeyDown)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = prevOverflow
    }
  }, [open])

  const links: NavLink[] = [
    { href: '/employees', label: 'セラピスト一覧' },
    ...(isLoggedIn
      ? [
          { href: '/chat', label: 'メッセージ', badge: true },
          { href: '/appointments', label: '予約' },
          { href: '/settings', label: '設定' },
          ...(isEmployee ? [{ href: '/dashboard', label: '管理画面' }] : []),
        ]
      : []),
  ]

  return (
    <>
      {/* デスクトップ表示 */}
      <div className="hidden md:flex items-center gap-6 text-sm">
        {links.map((link) => (
          <Link key={link.href} href={link.href} className="relative text-gray-600 hover:text-black transition">
            {link.label}
            {link.badge && <UnreadBadge count={unreadCount} />}
          </Link>
        ))}

        {isLoggedIn ? (
          <div className="flex items-center gap-3">
            <span className="text-gray-400 text-xs">{displayName || '名前未設定'}</span>
            <LogoutButton />
          </div>
        ) : (
          <Link
            href="/login"
            className="px-4 py-1.5 bg-accent-600 text-white rounded-lg hover:bg-accent-700 transition"
          >
            ログイン
          </Link>
        )}
      </div>

      {/* ハンバーガーボタン */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="md:hidden relative p-2 -mr-2 text-gray-600 hover:text-black transition"
        aria-label="メニューを開く"
        aria-expanded={open}
      >
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <line x1="2" y1="5.5" x2="20" y2="5.5" />
          <line x1="2" y1="11" x2="20" y2="11" />
          <line x1="2" y1="16.5" x2="20" y2="16.5" />
        </svg>
        {isLoggedIn && unreadCount > 0 && (
          <span className="absolute top-0.5 right-0.5 w-2 h-2 bg-red-500 rounded-full" />
        )}
      </button>

      {/* モバイルドロワー */}
      <div
        className={`fixed inset-0 z-50 md:hidden ${open ? '' : 'pointer-events-none'}`}
        aria-hidden={!open}
      >
        <div
          className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`}
          onClick={() => setOpen(false)}
        />
        <div
          className={`absolute right-0 top-0 h-full w-72 max-w-[80%] bg-background shadow-xl transition-transform duration-300 ease-out flex flex-col ${
            open ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between px-4 h-[57px] border-b">
            <span className="font-serif text-lg font-medium text-foreground">メニュー</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="p-2 -mr-2 text-gray-600 hover:text-black transition"
              aria-label="メニューを閉じる"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <line x1="1.5" y1="1.5" x2="16.5" y2="16.5" />
                <line x1="16.5" y1="1.5" x2="1.5" y2="16.5" />
              </svg>
            </button>
          </div>

          <nav className="flex flex-col p-2 gap-1 text-sm overflow-y-auto">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="relative px-3 py-3 rounded-lg text-gray-600 hover:text-black hover:bg-black/5 transition"
              >
                {link.label}
                {link.badge && <UnreadBadge count={unreadCount} />}
              </Link>
            ))}
          </nav>

          <div className="mt-auto p-4 border-t">
            {isLoggedIn ? (
              <div className="flex items-center justify-between">
                <span className="text-gray-400 text-xs">{displayName || '名前未設定'}</span>
                <LogoutButton />
              </div>
            ) : (
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="block text-center px-4 py-2 bg-accent-600 text-white rounded-lg hover:bg-accent-700 transition"
              >
                ログイン
              </Link>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
