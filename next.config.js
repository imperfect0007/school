/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'rsllcsqmzeolztaijkhd.supabase.co',
        port: '',
        pathname: '/storage/v1/object/public/project/**',
      },
    ],
  },
}

module.exports = nextConfig
