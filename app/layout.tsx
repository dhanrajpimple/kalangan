import type { ReactNode } from 'react';
import type { Metadata, Viewport } from 'next';
import { Kalam, Mukta, Yatra_One } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import Navbar from '@/components/Navbar';
import OrderPanel from '@/components/OrderPanel';
import { SITE_CONFIG, absoluteUrl } from '@/config/seo';
import { categoryPages } from '@/config/categoryPages';

// All three faces include Devanagari; browsers fetch that part only when a page uses it.
const yatra = Yatra_One({ weight: '400', subsets: ['latin'], variable: '--font-yatra' });
const mukta = Mukta({ weight: ['400', '700'], subsets: ['latin'], variable: '--font-mukta' });
const kalam = Kalam({ weight: '400', subsets: ['latin'], variable: '--font-kalam', preload: false });

// No canonical here: pages would inherit it and all point at the homepage.
export const metadata: Metadata = {
    metadataBase: new URL(SITE_CONFIG.url),
    applicationName: SITE_CONFIG.name,
    title: { default: 'Kalangan Handmade | Customized Frames, Nameplates & Gifts', template: '%s | Kalangan Handmade' },
    verification: { google: 'VaXszaSOtruwDwMIseI5V-nBAqQeA7f7RFbrIv3so30' },
    authors: [{ name: SITE_CONFIG.name }],
    manifest: '/site.webmanifest',
    icons: {
        icon: [
            { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
            { url: '/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
        ],
        apple: '/apple-touch-icon.png',
    },
    robots: { index: true, follow: true, googleBot: { 'max-image-preview': 'large', 'max-snippet': -1 } },
};

export const viewport: Viewport = { themeColor: '#4b1230' };

const organization = {
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'WebSite', '@id': `${SITE_CONFIG.url}/#website`, url: SITE_CONFIG.url, name: SITE_CONFIG.name,
            alternateName: [SITE_CONFIG.shortName, SITE_CONFIG.marathiName], inLanguage: 'en-IN',
            publisher: { '@id': `${SITE_CONFIG.url}/#business` },
        },
        {
            '@type': 'LocalBusiness', '@id': `${SITE_CONFIG.url}/#business`, name: SITE_CONFIG.name,
            alternateName: [SITE_CONFIG.shortName, SITE_CONFIG.marathiName], url: SITE_CONFIG.url,
            description: 'Handmade customized nameplates, photo frames, wedding frames, karwali badges and fridge magnets, made in Mumbai and delivered across India.',
            image: absoluteUrl(SITE_CONFIG.ogImage), logo: absoluteUrl('/android-chrome-512x512.png'),
            telephone: SITE_CONFIG.phone, email: SITE_CONFIG.email, priceRange: '₹50 - ₹2999',
            address: {
                '@type': 'PostalAddress', addressLocality: SITE_CONFIG.address.city, addressRegion: SITE_CONFIG.address.state,
                postalCode: SITE_CONFIG.address.postalCode, addressCountry: SITE_CONFIG.address.country,
            },
            areaServed: { '@type': 'Country', name: 'India' },
            openingHoursSpecification: {
                '@type': 'OpeningHoursSpecification',
                dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '09:00', closes: '21:00',
            },
            sameAs: [SITE_CONFIG.instagram],
        },
    ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="en-IN" className={`${yatra.variable} ${mukta.variable} ${kalam.variable}`} data-scroll-behavior="smooth">
            <body>
                <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:bg-white focus:px-4 focus:py-2 focus:font-bold">Skip to content</a>
                <JsonLd data={organization} />
                <Navbar categories={categoryPages.map(({ slug, name }) => ({ slug, name }))} />
                <main id="main">{children}</main>
                <Footer />
                <OrderPanel />
                <Analytics />
            </body>
        </html>
    );
}
