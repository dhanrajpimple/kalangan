import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound, permanentRedirect } from 'next/navigation';
import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import OrderButton from '@/components/OrderButton';
import ProductCard, { orderItem } from '@/components/ProductCard';
import ProductGrid from '@/components/ProductGrid';
import WhatsAppLink from '@/components/WhatsAppLink';
import { SITE_CONFIG, absoluteUrl } from '@/config/seo';
import { getAllProducts, getCategories, getProductById, pageForCategory } from '@/services/catalog';
import type { Product } from '@/services/supabaseServer';
import { pageMetadata } from '@/lib/metadata';
import { descriptionLines, formatPrice, productAlt, productSize, productTitle, visiblePrice } from '@/lib/product';
import { generateSlug, parseSlugId } from '@/lib/slugUtils';

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
    return (await getAllProducts()).map(product => ({ slug: generateSlug(product.name, product.id) }));
}

function summary(product: Product): string {
    const price = visiblePrice(product);
    const text = `${productTitle(product)}${price === null ? '' : `, ${formatPrice(price)}`}. Handmade in Mumbai by Kalangan. ${descriptionLines(product).slice(0, 1).join('')}`.trim();
    const full = `${text.replace(/[.!]*$/, '.')} Delivered across India.`;
    return full.length <= 160 ? full : `${full.slice(0, 157).replace(/\s+\S*$/, '')}…`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const product = await getProductById(parseSlugId((await params).slug));
    if (!product) return { title: 'Page not found', robots: { index: false } };
    return pageMetadata({
        title: productTitle(product),
        description: summary(product),
        path: `/products/${generateSlug(product.name, product.id)}`,
        image: product.image_url || undefined,
        imageAlt: productAlt(product),
    });
}

export default async function ProductPage({ params }: Props) {
    const { slug } = await params;
    const product = await getProductById(parseSlugId(slug));
    if (!product) notFound();

    const canonicalSlug = generateSlug(product.name, product.id);
    if (slug !== canonicalSlug) permanentRedirect(`/products/${canonicalSlug}`);

    const [categories, products] = await Promise.all([getCategories(), getAllProducts()]);
    const row = categories.find(category => category.id === product.category_id);
    const category = row && pageForCategory(row);
    const others = products.filter(other => other.id !== product.id && other.in_stock);
    const related = [
        ...others.filter(other => other.category_id === product.category_id),
        ...others.filter(other => other.category_id !== product.category_id),
    ].slice(0, 4);

    const path = `/products/${canonicalSlug}`;
    const title = productTitle(product);
    const price = visiblePrice(product);
    const size = productSize(product);
    const lines = descriptionLines(product);
    const facts: [string, string][] = [
        ...(size ? [['Size', size] as [string, string]] : []),
        ['Made', 'By hand in Mumbai'],
        ['Time', '7 to 10 days for custom orders'],
        ['Delivery', 'Across India, free within Dombivli'],
    ];

    return (
        <div className="wrap pb-20">
            <JsonLd data={{
                '@context': 'https://schema.org', '@type': 'Product', '@id': `${absoluteUrl(path)}#product`, url: absoluteUrl(path),
                name: title, description: lines.join('. ') || summary(product), sku: product.id,
                image: absoluteUrl(product.image_url || '/android-chrome-512x512.png'),
                brand: { '@type': 'Brand', name: SITE_CONFIG.name },
                ...(category && { category: category.name }),
                ...(size && { size }),
                ...(price !== null && {
                    offers: {
                        '@type': 'Offer', url: absoluteUrl(path), price, priceCurrency: 'INR',
                        availability: `https://schema.org/${product.in_stock ? 'InStock' : 'OutOfStock'}`,
                        itemCondition: 'https://schema.org/NewCondition',
                        seller: { '@id': `${SITE_CONFIG.url}/#business` },
                    },
                }),
            }} />
            <Breadcrumbs items={[
                category ? { name: category.name, path: `/${category.slug}` } : { name: 'All products', path: '/products' },
                { name: title, path },
            ]} />

            <div className="grid gap-10 pt-2 md:grid-cols-2 md:gap-14">
                <div className="print self-start">
                    <div className="relative aspect-[4/5] bg-mat">
                        <Image src={product.image_url || '/logo.png'} alt={productAlt(product)} fill preload sizes="(max-width: 768px) 92vw, 540px" className="object-contain" />
                    </div>
                </div>

                <div className="self-center">
                    <h1 className="text-[clamp(2rem,1.4rem+2.6vw,3.25rem)]">{title}</h1>
                    {price !== null && <p className="tag mt-5 text-2xl">{formatPrice(price)}</p>}
                    {lines.length > 0 && <div className="mt-6 space-y-2 text-lg">{lines.map(line => <p key={line}>{line}</p>)}</div>}

                    <dl className="mt-6">
                        {facts.map(([label, value]) => (
                            <div key={label} className="stitch-top flex gap-4 py-2.5">
                                <dt className="w-24 shrink-0 text-soft">{label}</dt>
                                <dd className="font-bold">{value}</dd>
                            </div>
                        ))}
                    </dl>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                        <OrderButton item={orderItem(product)} inStock={product.in_stock} large />
                        <WhatsAppLink context="product_page" message={`Hi Kalangan, I am interested in:\n\n${title}${price === null ? '' : `\nPrice: ${formatPrice(price)}`}\n${absoluteUrl(path)}\n\nPlease tell me about customization and delivery.`}>
                            Ask on WhatsApp
                        </WhatsAppLink>
                    </div>
                    <p className="mt-4 text-soft">Custom pieces can be returned only if they arrive damaged or faulty. <Link href="/refund" className="link">Returns policy</Link></p>
                </div>
            </div>

            <section className="pt-20">
                <h2 className="h2 mb-8">You may also like</h2>
                <ProductGrid>{related.map(other => <ProductCard key={other.id} product={other} />)}</ProductGrid>
            </section>
        </div>
    );
}
