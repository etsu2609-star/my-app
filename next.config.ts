import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  allowedDevOrigins: ['192.168.3.220', '192.168.3.18', '10.72.37.252'],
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