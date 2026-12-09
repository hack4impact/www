import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.ctfassets.net',
      },
    ],
  },
  async redirects() {
    if (process.env.NODE_ENV !== 'production') return []

    return [
      {
        source: '/:path((?!coming-soon|_next|.*\\.).*)',
        destination: '/coming-soon',
        permanent: false,
      },
    ]
  },
}

export default nextConfig
