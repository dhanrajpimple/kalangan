import type { NextConfig } from 'next';
import { categoryPages } from './config/categoryPages';

const nextConfig: NextConfig = {
    poweredByHeader: false,
    images: {
        remotePatterns: [
            { protocol: 'https', hostname: '*.supabase.co', pathname: '/storage/v1/object/public/**' },
        ],
        formats: ['image/avif', 'image/webp'],
    },
    // Old menu links looked like /products?category=<id>. Send them to the category's own page.
    async redirects() {
        return categoryPages.map(page => ({
            source: '/products',
            has: [{ type: 'query' as const, key: 'category', value: page.categoryId }],
            destination: `/${page.slug}`,
            permanent: true,
        }));
    },
    async headers() {
        return [{
            source: '/(.*)',
            headers: [
                { key: 'X-Content-Type-Options', value: 'nosniff' },
                { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
                { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
            ],
        }];
    },
};

export default nextConfig;
