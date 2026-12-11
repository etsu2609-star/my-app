import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import Image from 'next/image'
import NavbarClient from './NavbarClient'
import { getUnreadCount } from '@/lib/unread'

export default async function Navbar() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: profile } = user
    ? await supabase
        .from('profiles')
        .select('role, display_name')
        .eq('id', user.id)
        .single()
    : { data: null }

  const unreadCount = user && profile
    ? await getUnreadCount(user.id, profile.role)
    : 0

  return (
    <header className="border-b px-6 py-4 h-[57px] flex items-center">
      <nav className="max-w-5xl mx-auto flex items-center justify-between w-full">
        <Link href="/" className="flex items-center">
          <Image
            src="/images/logo.png"
            alt="Therapist Link"
            width={2901}
            height={699}
            priority
            className="h-8 w-auto"
          />
        </Link>

        <NavbarClient
          isLoggedIn={!!user}
          userId={user?.id ?? ''}
          displayName={profile?.display_name ?? null}
          isEmployee={profile?.role === 'employee'}
          initialUnreadCount={unreadCount}
        />
      </nav>
    </header>
  )
}
