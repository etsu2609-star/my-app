export type Profile = {
  id: string
  role: 'employee' | 'user'
  display_name: string
  bio: string
  avatar_url: string
  banner_url: string
  job_title: string
  is_public: boolean
  is_subscribed: boolean
  stripe_customer_id: string | null
  stripe_subscription_id: string | null
  subscription_cancel_at_period_end: boolean
  subscription_current_period_end: string | null
  region: string
  age: number | null
  phone: string
  gender: 'male' | 'female' | 'other' | '' | null
  therapist_years: number | null
  created_at: string
}

export type Message = {
  id: string
  sender_id: string
  body: string
  created_at: string
}

export type Menu = {
  id: string
  employee_id: string
  tab: string
  name: string
  price: number
  description: string
  sort_order: number
}

export type Tag = {
  id: string
  name: string
}