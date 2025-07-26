// next.config.ts
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
    async rewrites() {
        return [
            {
                source: '/core/:path*',
                destination: `${process.env.BACKEND_CORE_API_BASE_URL}/:path*`,
            },
        ];
    },
};

export default nextConfig;
