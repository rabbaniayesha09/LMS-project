/** @type {import('next').NextConfig} */
import { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // appDir is enabled by default in recent Next versions; don't put it under experimental here
  experimental: {},
  async rewrites() {
    if (process.env.NODE_ENV === 'development') {
      return [
        {
          source: '/api/:path*',
          destination: 'http://localhost:4000/api/:path*' // <-- forward to your backend
        }
      ]
    }
    return []
  }
}

export default nextConfig