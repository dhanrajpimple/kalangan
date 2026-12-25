import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/config/seo';
import { categoryPages } from '@/config/categoryPages';
import { guides } from '@/config/guides';
import { getAllProducts } from '@/services/catalog';
import { generateSlug } from '@/lib/slugUtils';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const products = await getAllProducts();
    return [
        { url: absoluteUrl('/') },
        { url: absoluteUrl('/products') },
        { url: absoluteUrl('/bulk-orders') },
        ...categoryPages.map(page => ({ url: absoluteUrl(`/${page.slug}`), images: [absoluteUrl(page.image)] })),
        ...products.map(product => {
            const modified = product.updated_at ?? product.created_at;
            return {
                url: absoluteUrl(`/products/${generateSlug(product.name, product.id)}`),
                ...(modified && { lastModified: new Date(modified) }),
                ...(product.image_url && { images: [absoluteUrl(product.image_url)] }),
            };
        }),
        { url: absoluteUrl('/guides') },
        ...guides.map(guide => ({ url: absoluteUrl(`/guides/${guide.slug}`), lastModified: guide.published, images: [absoluteUrl(guide.image)] })),
        ...['/about', '/contact', '/refund', '/terms', '/privacy'].map(path => ({ url: absoluteUrl(path) })),
    ];
}
