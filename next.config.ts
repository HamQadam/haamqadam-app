// next.config.ts
import type { NextConfig } from 'next';
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
    async rewrites() {
        return [
            {
                source: '/api/:path*',
                destination: `${process.env.BACKEND_API_BASE_URL}/api/:path*`,
            },
        ];
    },
};

const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);
