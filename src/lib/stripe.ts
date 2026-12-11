import Stripe from 'stripe'

// 未設定時も空文字だとコンストラクタが例外を投げてルートごとクラッシュするため、
// ダミー値でインスタンス化だけは通し、実際のAPI呼び出し側でエラーハンドリングする。
export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_not_configured')

// 掲載プランの月額料金（円）。変更する場合はここだけ直せばよい。
export const SUBSCRIPTION_PRICE_JPY = 3000
