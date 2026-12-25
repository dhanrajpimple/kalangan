import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Breadcrumbs from '@/components/Breadcrumbs';
import CategoryCard from '@/components/CategoryCard';
import JsonLd from '@/components/JsonLd';
import ProductGrid from '@/components/ProductGrid';
import WhatsAppLink from '@/components/WhatsAppLink';
import { getCategoryPage } from '@/config/categoryPages';
import { guides } from '@/config/guides';
import { SITE_CONFIG, absoluteUrl } from '@/config/seo';
import { pageMetadata } from '@/lib/metadata';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => guides.map(({ slug }) => ({ slug }));

const find = async (params: Props['params']) => {
    const { slug } = await params;
    return guides.find(guide => guide.slug === slug) ?? notFound();
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { title, description, slug, image, imageAlt } = await find(params);
    return pageMetadata({ title, description, path: `/guides/${slug}`, image, imageAlt });
}

export default async function GuidePage({ params }: Props) {
    const guide = await find(params);
    const path = `/guides/${guide.slug}`;
    const business = { '@id': `${SITE_CONFIG.url}/#business` };

    return (
        <article className="wrap pb-20">
            <JsonLd data={{
                '@context': 'https://schema.org', '@type': 'Article', headline: guide.heading, description: guide.description,
                image: absoluteUrl(guide.image), datePublished: guide.published, dateModified: guide.published,
                mainEntityOfPage: absoluteUrl(path), inLanguage: 'en-IN',
                author: { '@type': 'Organization', name: SITE_CONFIG.name, url: SITE_CONFIG.url }, publisher: business,
            }} />
            <Breadcrumbs items={[{ name: 'Guides', path: '/guides' }, { name: guide.heading, path }]} />
            <div className="grid items-center gap-10 pt-2 md:grid-cols-[1.3fr_1fr]">
                <div>
                    <h1 className="text-[clamp(2rem,1.4rem+2.6vw,3.25rem)]">{guide.heading}</h1>
                    <p className="mt-5 max-w-prose text-lg">{guide.intro}</p>
                </div>
                <div className="print mx-auto w-full max-w-sm rotate-1">
                    <Image src={guide.image} alt={guide.imageAlt} width={800} height={600} preload sizes="(max-width: 768px) 90vw, 384px" className="aspect-[4/3] w-full object-cover" />
                </div>
            </div>

            <div className="mt-14 max-w-3xl space-y-12">
                {guide.sections.map(({ heading, text, rows }) => (
                    <section key={heading}>
                        <h2 className="text-3xl">{heading}</h2>
                        {text && <p className="mt-3 max-w-prose">{text}</p>}
                        {rows && (
                            <dl className="mt-4">
                                {rows.map(({ label, note, lang }) => (
                                    <div key={label} className="stitch-top grid gap-x-6 py-3 sm:grid-cols-[1.1fr_1.4fr]">
                                        <dt lang={lang} className="text-lg font-bold">{label}</dt>
                                        <dd>{note}</dd>
                                    </div>
                                ))}
                            </dl>
                        )}
                    </section>
                ))}
            </div>

            <section className="pt-16">
                <h2 className="h2 mb-8">See the designs</h2>
                <ProductGrid>
                    {guide.categories.map(slug => <CategoryCard key={slug} page={getCategoryPage(slug)} />)}
                </ProductGrid>
                <WhatsAppLink context={`guide_${guide.slug}`} className="btn btn-leaf mt-8">Send us your wording on WhatsApp</WhatsAppLink>
                <p className="mt-4">Ordering for many guests? See <Link href="/bulk-orders" className="link">bulk orders</Link>.</p>
            </section>
        </article>
    );
}
