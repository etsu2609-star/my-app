import type { NextConfig } from 'next'

// スマホ実機など別端末から開発サーバーを開くときのホスト。
// .env.local に DEV_ALLOWED_ORIGINS=192.168.x.x,10.x.x.x のようにカンマ区切りで書く。
const allowedDevOrigins = (process.env.DEV_ALLOWED_ORIGINS ?? '')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean)

const nextConfig: NextConfig = {
  allowedDevOrigins,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'patlslwlzutrtpqdkmvn.supabase.co',
        pathname: '/storage/v1/object/public/**',
      },
    ],
  },
}

export default nextConfig