/**
 * Server-side Supabase reads for Server Components, cached for an hour.
 * Never import this in 'use client' files (types are fine).
 */
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const REVALIDATE_SECONDS = 3600;

export interface Category {
    id: string;
    category_name: string;
}

export interface Product {
    id: string;
    name: string;
    image_url: string;
    description: string;
    in_stock: boolean;
    category_id: string;
    best_seller: boolean;
    show_description?: boolean;
    created_at?: string;
    updated_at?: string;
    /** Only set on products kept in code. */
    image_alt?: string;
    image_position?: string;
    image_fit?: 'cover' | 'contain';
}

/** Throws when Supabase is configured but unreachable, so callers can tell "empty" from "failed". */
async function fetchRpc<T>(rpcName: string, body: Record<string, unknown> = {}): Promise<T[]> {
    if (!SUPABASE_URL || !SUPABASE_KEY) {
        console.warn(`Supabase env vars are not set; ${rpcName} returns no rows.`);
        return [];
    }
    const response = await fetch(`${SUPABASE_URL}/rest/v1/rpc/${rpcName}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            apikey: SUPABASE_KEY,
            Authorization: `Bearer ${SUPABASE_KEY}`,
        },
        body: JSON.stringify(body),
        next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!response.ok) throw new Error(`RPC ${rpcName} failed: ${response.status}`);
    const rows: unknown = await response.json();
    return Array.isArray(rows) ? (rows as T[]) : [];
}

export const fetchCategories = () => fetchRpc<Category>('get_categories');

type ProductRow = Product & { price?: number; show_price?: boolean };

/** The site does not show prices, so drop them here: nothing past this point, browser included, receives them. */
export async function fetchProducts(): Promise<Product[]> {
    const rows = await fetchRpc<ProductRow>('get_products_by_category', { cat_id: null, bestseller_only: false });
    return rows.map(row => {
        const product = { ...row };
        delete product.price;
        delete product.show_price;
        return product;
    });
}
