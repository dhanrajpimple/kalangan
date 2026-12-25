import Image from 'next/image';
import Link from 'next/link';
import CategoryCard from '@/components/CategoryCard';
import Faqs from '@/components/Faqs';
import OrderSteps from '@/components/OrderSteps';
import ProductCard from '@/components/ProductCard';
import ProductGrid from '@/components/ProductGrid';
import Rangoli from '@/components/Rangoli';
import Reviews from '@/components/Reviews';
import WhatsAppLink from '@/components/WhatsAppLink';
import { categoryPages } from '@/config/categoryPages';
import { getAllProducts } from '@/services/catalog';
import { pageMetadata } from '@/lib/metadata';
import type { Product } from '@/services/supabaseServer';

const TITLE = 'Handmade Gifts, Frames & Nameplates | Kalangan Handmade';

export const metadata = {
    ...pageMetadata({
        title: TITLE,
        description: 'Handmade gifts from कलांगण, Mumbai: customized nameplates, photo frames, wedding frames and magnets. Single pieces or bulk orders, delivered across India.',
        path: '/',
    }),
    title: { absolute: TITLE },
};

const faqs: [string, string][] = [
    ['How do I place an order?', 'Add products to your order on this site and press “Review order”, or message us directly on WhatsApp. We confirm the design, price and delivery with you before making anything.'],
    ['How long does delivery take?', 'Ready pieces usually take 5 to 7 business days. Custom orders usually take 7 to 10 days. Tell us if you need it by a certain date.'],
    ['How much is delivery?', 'Delivery is free within Dombivli. For other places the charge depends on the address, and we tell you before you confirm.'],
    ['Do you take bulk orders for return gifts?', 'Yes. Send us the product, quantity and function date on WhatsApp for a price.'],
];

/** One product per category first, so the shelf shows the range and not six similar frames. */
function pickFeatured(products: Product[], count: number): Product[] {
    const available = products.filter(product => product.best_seller && product.in_stock);
    const seen = new Set<string>();
    const first = available.filter(({ category_id }) => !seen.has(category_id) && seen.add(category_id));
    return [...first, ...available.filter(product => !first.includes(product))].slice(0, count);
}

export default async function Home() {
    const featured = pickFeatured(await getAllProducts(), 8);

    return (
        <>
            <section className="relative overflow-hidden bg-wine text-white">
                <Rangoli className="absolute left-1/2 top-[68%] size-[38rem] -translate-x-1/2 -translate-y-1/2 text-white/25 md:left-[76%] md:top-1/2 md:size-[46rem]" />
                <div className="wrap relative grid items-center gap-12 py-14 md:grid-cols-2 md:py-20">
                    <div>
                        <h1 className="text-[clamp(2.4rem,1.6rem+3vw,4rem)] leading-[1.1]">Handmade gifts and customized frames from Mumbai</h1>
                        <p className="mt-6 max-w-md text-xl text-white/90">Nameplates in Marathi, pop-up photo frames, wedding frames and fridge magnets, made with your names, photos and dates.</p>
                        <div className="mt-8 flex flex-wrap gap-3">
                            <Link href="/products" className="btn bg-zari text-ink hover:bg-[#f0bd5e]">See all products</Link>
                            <WhatsAppLink context="home_hero">Order on WhatsApp</WhatsAppLink>
                        </div>
                    </div>
                    <div className="relative mx-auto grid w-full max-w-md grid-cols-5 items-end md:max-w-none">
                        <div className="print col-span-4 -rotate-2">
                            <Image src="/products/paithani-marathi-nameplate.webp" alt="Marathi nameplate for the Pawar family with a Paithani border, in a black frame" width={1200} height={1207} sizes="(max-width: 768px) 75vw, 440px" preload className="h-auto w-full" />
                        </div>
                        <div className="print col-span-2 col-start-1 -mt-16 rotate-3 md:-mt-20">
                            <Image src="/products/marathi-wedding-frame.webp" alt="Wedding frame with the couple’s names in Marathi, their photo, wedding date and pearl strings" width={600} height={400} sizes="(max-width: 768px) 38vw, 220px" loading="eager" className="aspect-[3/2] w-full object-cover" style={{ objectPosition: '50% 30%' }} />
                        </div>
                        <div className="print col-span-2 col-start-4 row-start-2 -mt-28 rotate-2 md:-mt-36">
                            <Image src="/products/city-name-fridge-magnets.webp" alt="Fridge magnets with Marathi city names in railway station sign style" width={600} height={750} sizes="(max-width: 768px) 38vw, 220px" loading="eager" className="aspect-[4/5] w-full object-cover" style={{ objectPosition: '50% 30%' }} />
                        </div>
                    </div>
                </div>
                <div className="zari relative" aria-hidden="true" />
            </section>

            <section className="wrap py-16 md:py-20">
                <h2 className="h2 mb-8">What would you like made?</h2>
                <ProductGrid>
                    {categoryPages.map(page => <CategoryCard key={page.slug} page={page} />)}
                    <div className="cut stitch flex flex-col justify-center gap-3 p-5">
                        <p className="font-display text-xl leading-tight sm:text-2xl">Something else in mind?</p>
                        <p className="leading-snug text-soft">Send a photo or an idea and we will tell you if we can make it.</p>
                        <WhatsAppLink context="home_custom" message="Hi Kalangan, I have an idea for a custom gift." className="link inline-flex items-center gap-2 self-start">Ask us</WhatsAppLink>
                    </div>
                </ProductGrid>
            </section>

            <section className="bg-mat py-16 md:py-20">
                <div className="wrap">
                    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                        <h2 className="h2">Popular pieces</h2>
                        <Link href="/products" className="link">See all products</Link>
                    </div>
                    <ProductGrid>{featured.map(product => <ProductCard key={product.id} product={product} />)}</ProductGrid>
                </div>
            </section>

            <section className="wrap py-16 md:py-20">
                <h2 className="h2 mb-8">How ordering works</h2>
                <OrderSteps />
                <p className="mt-10 text-lg">Need return gifts for a wedding, housewarming or office event? See <Link href="/bulk-orders" className="link">bulk orders for handmade gifts</Link>.</p>
            </section>

            <Reviews />

            <section className="wrap grid gap-8 py-16 md:grid-cols-[1fr_2fr] md:py-20">
                <div>
                    <h2 className="h2">Before you order</h2>
                    <p className="mt-3 text-soft">Not answered here? <Link href="/contact" className="link">Contact us</Link></p>
                </div>
                <Faqs faqs={faqs} />
            </section>
        </>
    );
}
