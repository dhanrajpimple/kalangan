import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import Faqs from '@/components/Faqs';
import JsonLd from '@/components/JsonLd';
import WhatsAppLink from '@/components/WhatsAppLink';
import { SITE_CONFIG, absoluteUrl } from '@/config/seo';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
    title: 'Contact Us to Order Custom Gifts',
    description: 'Message Kalangan Handmade on WhatsApp at +91 98332 91030 to order customized frames, nameplates and wedding gifts. Monday to Saturday, 9 am to 9 pm.',
    path: '/contact',
});

const faqs: [string, string][] = [
    ['How long does delivery take?', 'Ready pieces usually take 5 to 7 business days. Custom orders usually take 7 to 10 days.'],
    ['Can you customize the names and design?', 'Yes. Send us the names, wording, photos and colours you want, and we will confirm the design before making it.'],
    ['Do you take bulk orders?', 'Yes. We have special prices for bulk orders. Send us the product, quantity and date you need them.'],
    ['What should I send in my first message?', 'The product you like, the names or wording, your photos if it is a photo frame, the date you need it and your PIN code.'],
];

export default function Contact() {
    const rows: [string, string, string][] = [
        ['Phone', SITE_CONFIG.phoneDisplay, `tel:${SITE_CONFIG.phone}`],
        ['Email', SITE_CONFIG.email, `mailto:${SITE_CONFIG.email}`],
        ['Instagram', '@__kalangan_', SITE_CONFIG.instagram],
    ];
    return (
        <div className="wrap pb-20">
            <JsonLd data={{ '@context': 'https://schema.org', '@type': 'ContactPage', url: absoluteUrl('/contact'), name: 'Contact Kalangan Handmade', about: { '@id': `${SITE_CONFIG.url}/#business` } }} />
            <Breadcrumbs items={[{ name: 'Contact', path: '/contact' }]} />
            <div className="grid gap-12 pt-4 md:grid-cols-2">
                <div>
                    <h1 className="text-[clamp(2.1rem,1.4rem+3.2vw,3.75rem)]">Tell us what you want made</h1>
                    <p className="mt-5 max-w-prose text-lg">WhatsApp is the quickest way to reach us, and you can send photos in the same chat.</p>
                    <WhatsAppLink context="contact" className="btn btn-leaf mt-7">Message us on WhatsApp</WhatsAppLink>
                </div>
                <dl className="cut stitch self-start bg-white p-6 sm:p-8">
                    {rows.map(([label, value, href]) => (
                        <div key={label} className="py-2.5">
                            <dt className="text-soft">{label}</dt>
                            <dd className="text-lg"><a href={href} className="link break-words">{value}</a></dd>
                        </div>
                    ))}
                    <div className="py-2.5"><dt className="text-soft">Hours</dt><dd className="text-lg font-bold">{SITE_CONFIG.hours}</dd></div>
                    <div className="py-2.5"><dt className="text-soft">Where we are</dt><dd className="text-lg font-bold">Mumbai, Maharashtra. We deliver across India.</dd></div>
                </dl>
            </div>
            <section className="grid gap-8 pt-20 md:grid-cols-[1fr_2fr]">
                <div>
                    <h2 className="h2">Quick answers</h2>
                    <p className="mt-3 text-soft">Ordering many pieces? See <Link href="/bulk-orders" className="link">bulk orders</Link>.</p>
                </div>
                <Faqs faqs={faqs} />
            </section>
        </div>
    );
}
