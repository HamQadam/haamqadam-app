// next.config.mjs

import withPWA from '@ducanh2912/next-pwa';

/** @type {import('next').NextConfig} */
const nextConfig = {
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
            { protocol: 'https', hostname: 'images.unsplash.com' },
            { protocol: 'https', hostname: 'i.pravatar.cc' },
        ],
    },
};

// PWA plugin configuration
const withPwaConfig =  withPWA({
    dest: 'public',
    register: true,
    skipWaiting: true,
    disable: process.env.NODE_ENV === 'development',
});


// Export the final configuration
export default withPwaConfig(nextConfig);