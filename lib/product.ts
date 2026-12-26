import type { Product } from '@/services/supabaseServer';

const SIZE = /size\s*[-:]?\s*(\d+(?:\.\d+)?)(?:\s*(?:by?|x|×)\s*(\d+(?:\.\d+)?))?\s*inch(?:es)?/i;

/** Matches a name that is nothing but a size, such as "Size 4 inch" or "8 by 12 inch". */
export const SIZE_ONLY_NAME = /^(?:size\s*[-:]?\s*)?(\d+(?:\.\d+)?(?:\s*(?:by?|x|×)\s*\d+(?:\.\d+)?)?\s*inch(?:es)?)$/i;

const rupees = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0, maximumFractionDigits: 2 });
export const formatPrice = (amount: number) => rupees.format(amount);

export const hasPrice = (price: number | null | undefined): price is number => typeof price === 'number' && price > 0;
export const priceLabel = (price: number | null | undefined) => (hasPrice(price) ? formatPrice(price) : 'Price on request');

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
        .filter((line, index, lines) => line && lines.findIndex(other => other.toLowerCase() === line.toLowerCase()) === index);
}

export const productAlt = (product: Product) =>
    product.image_alt ?? `${productTitle(product)}, handmade by Kalangan`;
