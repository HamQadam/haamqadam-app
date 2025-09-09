// next.config.ts
import type { NextConfig } from 'next';
import withPWA from 'next-pwa'


const nextConfig: NextConfig = {
    async rewrites() {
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
                port: '',
                pathname: '/**',
            },
            {
                protocol: 'https',
                hostname: 'i.pravatar.cc',
                port: '',
                pathname: '/**',
            },
            // Add any other domains you might use for images here in the future
        ],
    },
};


export default withPWA({
    dest: 'public',
    register: true,
    skipWaiting: true,
})(nextConfig as any)