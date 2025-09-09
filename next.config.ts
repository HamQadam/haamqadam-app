// next.config.ts (Corrected and Final Version)

import type { NextConfig } from 'next';
import withPWA from '@ducanh2912/next-pwa';

const nextConfig: NextConfig = {
    reactStrictMode: true,
    rewrites: async () => {
        return [
            {
                source: '/core/:path*',
                destination: `${process.env.BACKEND_CORE_API_BASE_URL}/:path*`,
            },
        ];
    },
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'images.unsplash.com',
            },
            {
                protocol: 'https',
                hostname: 'i.pravatar.cc',
            },
        ],
    },
};

// Wrap your nextConfig with the PWA configuration
const pwaConfig = withPWA({
    dest: 'public',
    register: true,
    disable: process.env.NODE_ENV === 'development',
    // The 'skipWaiting' property is now correctly placed inside workboxOptions
    workboxOptions: {
        skipWaiting: true,
    },
});

export default pwaConfig(nextConfig);