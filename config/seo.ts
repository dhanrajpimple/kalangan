// Central business details. Every page, schema block and link reads from here.
export const SITE_CONFIG = {
    name: 'Kalangan Handmade',
    shortName: 'Kalangan',
    marathiName: 'कलांगण',
    // The live domain redirects to www, so canonicals, sitemap and schema must use www too.
    url: 'https://www.kalanganhandmade.in',
    locale: 'en_IN',
    phone: '+919833291030',
    phoneDisplay: '+91 98332 91030',
    whatsapp: '919833291030',
    email: 'kalanganhandmade@gmail.com',
    hours: 'Monday to Saturday, 9 am to 9 pm',
    address: {
        city: 'Mumbai',
        state: 'Maharashtra',
        postalCode: '421301',
        country: 'IN',
    },
    instagram: 'https://www.instagram.com/__kalangan_',
    ogImage: '/og.jpg',
} as const;

export const absoluteUrl = (path: string) =>
    path.startsWith('http') ? path : `${SITE_CONFIG.url}${path === '/' ? '' : path}`;

export const whatsappUrl = (message?: string) =>
    `https://wa.me/${SITE_CONFIG.whatsapp}${message ? `?text=${encodeURIComponent(message)}` : ''}`;
