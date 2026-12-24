import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import ProductsBrowser from '@/components/ProductsBrowser';
import { absoluteUrl } from '@/config/seo';
import { getAllProducts, getCategories, pageForCategory } from '@/services/catalog';
import { pageMetadata } from '@/lib/metadata';
import { generateSlug } from '@/lib/slugUtils';
import { productTitle } from '@/lib/product';

export const metadata = pageMetadata({
    title: 'Handmade Gifts & Frames with Prices',
    description: 'See every handmade product with its price: nameplates, pop-up photo frames, wedding frames, badges, magnets and table top frames. Delivered across India.',
    path: '/products',
});

export default async function ProductsPage() {
    const [products, rows] = await Promise.all([getAllProducts(), getCategories()]);
    // Use the site's own names, so a database label like "Batches" reads "Karwali Badges".
    const categories = rows.map(row => ({ id: row.id, category_name: pageForCategory(row)?.name ?? row.category_name }));

    return (
        <div className="wrap pb-20">
            <JsonLd data={{
                '@context': 'https://schema.org', '@type': 'ItemList', name: 'Kalangan Handmade products', numberOfItems: products.length,
                itemListElement: products.map((product, index) => ({
                    '@type': 'ListItem', position: index + 1, name: productTitle(product),
                    url: absoluteUrl(`/products/${generateSlug(product.name, product.id)}`),
                })),
            }} />
            <Breadcrumbs items={[{ name: 'All products', path: '/products' }]} />
            <h1 className="pt-2 text-[clamp(2.1rem,1.4rem+3.2vw,3.75rem)]">Handmade gifts and frames</h1>
            <p className="mb-8 mt-4 max-w-prose text-lg">Add what you like to your order, then send it to us on WhatsApp with your names, photos and dates.</p>
            <ProductsBrowser products={products} categories={categories} />
        </div>
    );
}
