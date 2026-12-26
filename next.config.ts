import type { NextConfig } from 'next';
import { categoryPages } from './config/categoryPages';
import { SITE_CONFIG } from './config/seo';

const nextConfig: NextConfig = {
    poweredByHeader: false,
    images: {
        remotePatterns: [
            { protocol: 'https', hostname: '*.supabase.co', pathname: '/storage/v1/object/public/**' },
        ],
        formats: ['image/avif', 'image/webp'],
        // Some networks (IPv6 with NAT64, such as phone hotspots) resolve Supabase to an address Next.js treats as private.
        // Local development only: production keeps the check.
        dangerouslyAllowLocalIP: process.env.NODE_ENV === 'development',
    },
    // Old menu links looked like /products?category=<id>. Send them to the category's own page.
    async redirects() {
        return [
            // One address for Google: the bare domain goes to www. The Search Console file stays reachable on both.
            {
                source: '/:path((?!google483d10c7957a9524\\.html$).*)',
                has: [{ type: 'host' as const, value: 'kalanganhandmade.in' }],
                destination: `${SITE_CONFIG.url}/:path`,
                permanent: true,
            },
            ...categoryPages.map(page => ({
                source: '/products',
                has: [{ type: 'query' as const, key: 'category', value: page.categoryId }],
                destination: `/${page.slug}`,
                permanent: true,
            })),
            // Discontinued pages: keep old links and search results from ending in a 404.
            { source: '/wedding-badges', destination: '/products', permanent: true },
            { source: '/products/:slug(.*--static-batches-\\d+)', destination: '/products', permanent: true },
            { source: '/guides/karwali-badge-names-in-marathi', destination: '/guides', permanent: true },
        ];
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
