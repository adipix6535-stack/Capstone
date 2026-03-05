/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      // Add all your image domains here
      {
        protocol: 'https',
        hostname: 'i.ibb.co', // For ImgBB images
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: '*.ibb.co', // Alternative pattern
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com', // Google images
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: '*.googleusercontent.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'firebasestorage.googleapis.com', // Firebase Storage
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: '**', // Wildcard for all HTTPS domains (use with caution)
        port: '',
        pathname: '/**',
      },
    ],
  },
}

module.exports = nextConfig