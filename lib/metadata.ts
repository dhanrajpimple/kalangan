import type { Metadata } from 'next';
import { SITE_CONFIG, absoluteUrl } from '@/config/seo';

type PageMeta = {
    title: string;
    description: string;
    path: string;
    /** Site-relative or absolute image. Defaults to the 1200x630 share card. */
    image?: string;
    imageAlt?: string;
};

/** Next.js replaces (does not merge) openGraph per page, so build the full set in one place. */
export function pageMetadata({ title, description, path, image, imageAlt }: PageMeta): Metadata {
    const images = [
        image
            ? { url: absoluteUrl(image), alt: imageAlt ?? title }
            : { url: absoluteUrl(SITE_CONFIG.ogImage), width: 1200, height: 630, alt: 'Handmade frames, nameplates and gifts by Kalangan Handmade' },
    ];
    return {
        title,
        description,
        alternates: { canonical: absoluteUrl(path) },
        openGraph: {
            title,
            description,
            url: absoluteUrl(path),
            siteName: SITE_CONFIG.name,
            locale: SITE_CONFIG.locale,
            type: 'website',
            images,
        },
        twitter: { card: 'summary_large_image', title, description, images: images.map(i => i.url) },
    };
}
