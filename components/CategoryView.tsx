import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Breadcrumbs from './Breadcrumbs';
import CategoryCard from './CategoryCard';
import Faqs from './Faqs';
import JsonLd from './JsonLd';
import OrderSteps from './OrderSteps';
import ProductCard from './ProductCard';
import ProductGrid from './ProductGrid';
import WhatsAppLink from './WhatsAppLink';
import { categoryPages, type CategoryPage } from '@/config/categoryPages';
import { guides } from '@/config/guides';
import { SITE_CONFIG, absoluteUrl } from '@/config/seo';
import { getProductsForPage } from '@/services/catalog';
import { pageMetadata } from '@/lib/metadata';
import { generateSlug } from '@/lib/slugUtils';
import { productTitle } from '@/lib/product';

export const categoryMetadata = (page: CategoryPage): Metadata =>
    pageMetadata({ title: page.title, description: page.description, path: `/${page.slug}`, image: page.image, imageAlt: page.imageAlt });

export default async function CategoryView({ page }: { page: CategoryPage }) {
    const products = await getProductsForPage(page);
    const url = absoluteUrl(`/${page.slug}`);
    const related = guides.filter(guide => guide.categories.includes(page.slug));
    const others = categoryPages.filter(other => other.slug !== page.slug).slice(0, 4);

    return (
        <>
            <JsonLd data={{
                '@context': 'https://schema.org',
                '@graph': [
                    {
                        '@type': 'CollectionPage', '@id': `${url}#page`, url, name: page.heading, description: page.description,
                        inLanguage: 'en-IN', isPartOf: { '@id': `${SITE_CONFIG.url}/#website` },
                        primaryImageOfPage: { '@type': 'ImageObject', url: absoluteUrl(page.image), caption: page.imageAlt },
                        mainEntity: {
                            '@type': 'ItemList', numberOfItems: products.length,
                            itemListElement: products.map((product, index) => ({
                                '@type': 'ListItem', position: index + 1, name: productTitle(product),
                                url: absoluteUrl(`/products/${generateSlug(product.name, product.id)}`),
                            })),
                        },
                    },
                    {
                        '@type': 'FAQPage', '@id': `${url}#faq`,
                        mainEntity: page.faqs.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })),
                    },
                ],
            }} />

            <div className="wrap"><Breadcrumbs items={[{ name: page.name, path: `/${page.slug}` }]} /></div>

            <section className="wrap grid items-center gap-10 pb-16 pt-4 md:grid-cols-[1.15fr_1fr]">
                <div>
                    <h1 className="text-[clamp(2.1rem,1.4rem+3.2vw,3.75rem)]">{page.heading}</h1>
                    <p className="mt-5 max-w-prose text-lg">{page.intro}</p>
                    <div className="mt-7 flex flex-wrap gap-3">
                        {products.length > 0 && <a href="#products" className="btn btn-kumkum">See designs</a>}
                        <WhatsAppLink context={`category_${page.slug}`} message={`Hi Kalangan, I would like to ask about ${page.name}.`}>Ask on WhatsApp</WhatsAppLink>
                    </div>
                </div>
                <div className="print mx-auto w-full max-w-md rotate-1">
                    <Image src={page.image} alt={page.imageAlt} width={900} height={900} sizes="(max-width: 768px) 90vw, 450px" preload className="aspect-square w-full object-cover" style={{ objectPosition: page.imagePosition }} />
                </div>
            </section>

            {products.length > 0 && (
                <section id="products" className="bg-mat py-16">
                    <div className="wrap">
                        <h2 className="h2 mb-8">Designs you can order</h2>
                        <ProductGrid>{products.map(product => <ProductCard key={product.id} product={product} />)}</ProductGrid>
                    </div>
                </section>
            )}

            <section className="wrap py-16">
                <h2 className="h2">What we make</h2>
                <div className="mt-8 grid gap-8 md:grid-cols-3">
                    {page.sections.map(section => (
                        <div key={section.title} className="stitch-top pt-5">
                            <h3 className="text-2xl">{section.title}</h3>
                            <p className="mt-2">{section.text}</p>
                        </div>
                    ))}
                </div>
                <p className="mt-10"><strong>People order these for:</strong> {page.occasions.join(', ')}.</p>
                <p className="mt-3"><strong>Need many pieces?</strong> <Link href="/bulk-orders" className="link">Bulk orders and return gifts</Link></p>
                {related.map(guide => (
                    <p key={guide.slug} className="mt-3"><strong>Guide:</strong> <Link href={`/guides/${guide.slug}`} className="link">{guide.heading}</Link></p>
                ))}
            </section>

            <section className="bg-mat py-16">
                <div className="wrap">
                    <h2 className="h2 mb-8">How to order</h2>
                    <OrderSteps />
                </div>
            </section>

            <section className="wrap grid gap-8 py-16 md:grid-cols-[1fr_2fr]">
                <h2 className="h2">Questions about {page.name.toLowerCase().replace('saraswati', 'Saraswati')}</h2>
                <Faqs faqs={page.faqs} />
            </section>

            <section className="wrap pb-20">
                <h2 className="h2 mb-8">Other handmade gifts</h2>
                <ProductGrid>{others.map(other => <CategoryCard key={other.slug} page={other} />)}</ProductGrid>
            </section>
        </>
    );
}
