import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

// 未ログインのままアクセスさせないページ
const protectedPaths = ['/chat', '/appointments', '/dashboard']

// 表示名の設定が済んだユーザーIDを覚えておくCookie。
// 設定済みと分かれば以後のリクエストで profiles を読みに行かない。
// （書き換えられても本人の「名前設定への誘導」が省かれるだけで、権限には影響しない）
const PROFILE_READY_COOKIE = 'profile_ready'

export async function proxy(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() { return request.cookies.getAll() },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          )
          supabaseResponse = NextResponse.next({ request })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  // セッション更新（必須）
  const { data: { user } } = await supabase.auth.getUser()
  const { pathname } = request.nextUrl

  // 未ログインのまま保護ページへのアクセスをブロック
  if (!user) {
    if (protectedPaths.some(p => pathname.startsWith(p))) {
      const url = request.nextUrl.clone()
      url.pathname = '/login'
      return NextResponse.redirect(url)
    }
    return supabaseResponse
  }

  // 名前未設定の場合は設定ページへ誘導（設定ページ・APIはスルー）
  const skipProfileCheck =
    pathname.startsWith('/settings') ||
    pathname.startsWith('/api') ||
    request.cookies.get(PROFILE_READY_COOKIE)?.value === user.id

  if (!skipProfileCheck) {
    const { data: profile } = await supabase
      .from('profiles')
      .select('display_name')
      .eq('id', user.id)
      .single()

    if (profile && !profile.display_name) {
      const url = request.nextUrl.clone()
      url.pathname = '/settings'
      return NextResponse.redirect(url)
    }

    if (profile?.display_name) {
      supabaseResponse.cookies.set(PROFILE_READY_COOKIE, user.id, {
        httpOnly: true,
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production',
        path: '/',
        maxAge: 60 * 60 * 24 * 30,
      })
    }
  }

  return supabaseResponse
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
}
