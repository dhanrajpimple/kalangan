import type { Product } from '@/services/supabaseServer';

const SIZE = /size\s*[-:]?\s*(\d+(?:\.\d+)?)(?:\s*(?:by|x|×)\s*(\d+(?:\.\d+)?))?\s*inch(?:es)?/i;

export function productSize(product: Pick<Product, 'description'>): string | null {
    const match = product.description?.match(SIZE);
    if (!match) return null;
    return match[2] ? `${match[1]} × ${match[2]} inch` : `${match[1]} inch`;
}

/** Adds the size, so products sharing a name (two "Nameplate" rows) get distinct titles. */
export function productTitle(product: Pick<Product, 'name' | 'description'>): string {
    const size = productSize(product);
    return size && !/\d+\s*(?:x|×|by)\s*\d+/i.test(product.name) ? `${product.name}, ${size}` : product.name;
}

/** Description lines without the size, which is shown separately. */
export function descriptionLines(product: Product): string[] {
    if (product.show_description === false || !product.description) return [];
    return product.description
        .split(/\r?\n/)
        .map(line => line.replace(SIZE, '').replace(/✅/g, '').trim())
        .filter(Boolean);
}

export const visiblePrice = (product: Product): number | null =>
    product.show_price !== false && product.price > 0 ? product.price : null;

export const formatPrice = (price: number) => `₹${price.toLocaleString('en-IN')}`;

export const productAlt = (product: Product) =>
    product.image_alt ?? `${productTitle(product)}, handmade by Kalangan`;
