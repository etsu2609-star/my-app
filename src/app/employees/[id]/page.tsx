import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import ProfileTabs from './_components/ProfileTabs'
import type { Profile } from '@/types'

type Props = { params: Promise<{ id: string }> }

export default async function EmployeeDetailPage({ params }: Props) {
  const { id } = await params
  const supabase = await createClient()

  const { data: employee } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', id)
    .eq('role', 'employee')
    .eq('is_public', true)
    .single()

  if (!employee) notFound()

  const { data: { user } } = await supabase.auth.getUser()

  const { data: menus } = await supabase
    .from('menus')
    .select('*')
    .eq('employee_id', id)
    .order('sort_order')

  const { data: profileTags } = await supabase
    .from('profile_tags')
    .select('tag_id, tags(id, name)')
    .eq('profile_id', id)

  const tags = (profileTags ?? [])
    .map((pt: any) => pt.tags)
    .filter(Boolean)

  return (
    <ProfileTabs
      employee={employee as Profile}
      menus={menus ?? []}
      tags={tags}
      currentUserId={user?.id ?? null}
    />
  )
}
