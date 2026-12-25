import Image from 'next/image';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import CategoryCard from '@/components/CategoryCard';
import Faqs from '@/components/Faqs';
import JsonLd from '@/components/JsonLd';
import ProductGrid from '@/components/ProductGrid';
import WhatsAppLink from '@/components/WhatsAppLink';
import { getCategoryPage } from '@/config/categoryPages';
import { SITE_CONFIG, absoluteUrl } from '@/config/seo';
import { pageMetadata } from '@/lib/metadata';

const PATH = '/bulk-orders';
const IMAGE = '/products/city-name-fridge-magnets.webp';
const IMAGE_ALT = 'A set of handmade fridge magnets with Marathi city names, a popular choice for bulk return gifts';
const DESCRIPTION = 'Bulk orders for handmade return gifts: customized magnets, photo frames and table top frames for weddings, housewarming and offices. Delivered across India.';
const MESSAGE = 'Hi Kalangan, I would like a bulk order.\n\nProduct:\nQuantity:\nDate needed:\nDelivery PIN code:';

export const metadata = pageMetadata({ title: 'Bulk Handmade Return Gifts, Customized', description: DESCRIPTION, path: PATH, image: IMAGE, imageAlt: IMAGE_ALT });

const occasions = [
    { title: 'Weddings and engagements', text: 'Return gifts for guests, or a frame for each side of the family, with the couple’s names and date.' },
    { title: 'Housewarming and puja', text: 'Vitthal Mauli and Swami Samarth table top frames for griha pravesh, haldi-kunku and festivals.' },
    { title: 'Birthdays and naming ceremonies', text: 'Mini photo frames and magnets that are small enough for guests to carry home.' },
    { title: 'Offices and groups', text: 'Farewell frames with a team photo, and city name magnets for colleagues, schools or housing societies.' },
];

const gifts = ['customized-magnets', 'table-top-frames', 'customized-frames', 'wedding-gift-frames'];

const faqs: [string, string][] = [
    ['How do I get a price for a bulk order?', 'Send the product, quantity, date and delivery PIN code on WhatsApp. We have special prices for bulk orders, and we confirm the price and delivery charge before you decide.'],
    ['How early should I place a bulk order?', 'Custom orders usually take 7 to 10 days, and larger quantities can take longer. Message us as soon as your date is fixed, and earlier still before Diwali, Makar Sankranti and the wedding season.'],
    ['Can the gifts have our names and date on them?', 'Yes. Send the names, date and wording in Marathi or English, spelled exactly as you want them. If each piece needs a different name, send the full list and we will confirm it with you.'],
    ['Do you deliver bulk orders outside Mumbai?', 'Yes, we send orders across India. Delivery is free within Dombivli. For other places the charge depends on the quantity and address.'],
];

export default function BulkOrders() {
    const url = absoluteUrl(PATH);
    return (
        <div className="wrap pb-20">
            <JsonLd data={{
                '@context': 'https://schema.org',
                '@graph': [
                    {
                        '@type': 'Service', '@id': `${url}#service`, url, name: 'Bulk orders for handmade gifts', serviceType: 'Customized handmade return gifts in bulk',
                        description: DESCRIPTION, image: absoluteUrl(IMAGE), provider: { '@id': `${SITE_CONFIG.url}/#business` }, areaServed: { '@type': 'Country', name: 'India' },
                    },
                    {
                        '@type': 'FAQPage', '@id': `${url}#faq`,
                        mainEntity: faqs.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })),
                    },
                ],
            }} />
            <Breadcrumbs items={[{ name: 'Bulk orders', path: PATH }]} />

            <section className="grid items-center gap-10 pb-16 pt-4 md:grid-cols-[1.15fr_1fr]">
                <div>
                    <h1 className="text-[clamp(2.1rem,1.4rem+3.2vw,3.75rem)]">Handmade return gifts in bulk</h1>
                    <p className="mt-5 max-w-prose text-lg">Need gifts for a wedding, housewarming, haldi-kunku or office event? We make customized magnets, photo frames and table top frames in larger quantities, by hand in Mumbai, and deliver across India.</p>
                    <WhatsAppLink context="bulk_orders" message={MESSAGE} className="btn btn-leaf mt-7">Ask for a bulk price</WhatsAppLink>
                </div>
                <div className="print mx-auto w-full max-w-md rotate-1">
                    <Image src={IMAGE} alt={IMAGE_ALT} width={900} height={900} sizes="(max-width: 768px) 90vw, 450px" preload className="aspect-square w-full object-cover" style={{ objectPosition: '50% 35%' }} />
                </div>
            </section>

            <section className="pb-16">
                <h2 className="h2 mb-8">Gifts that work well in quantity</h2>
                <ProductGrid>{gifts.map(slug => <CategoryCard key={slug} page={getCategoryPage(slug)} />)}</ProductGrid>
            </section>

            <section className="pb-16">
                <h2 className="h2">What people order them for</h2>
                <div className="mt-8 grid gap-8 md:grid-cols-2">
                    {occasions.map(({ title, text }) => (
                        <div key={title} className="stitch-top pt-5">
                            <h3 className="text-2xl">{title}</h3>
                            <p className="mt-2">{text}</p>
                        </div>
                    ))}
                </div>
                <p className="mt-10">Still choosing? Read our <Link href="/guides/return-gifts-for-haldi-kunku-and-housewarming" className="link">return gift ideas</Link>, including how many to order.</p>
            </section>

            <section className="grid gap-8 md:grid-cols-[1fr_2fr]">
                <h2 className="h2">Questions about bulk orders</h2>
                <Faqs faqs={faqs} />
            </section>
        </div>
    );
}
