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
    /** In rupees. Missing or 0 means the price is given on request. */
    price?: number | null;
    show_description?: boolean;
    created_at?: string;
    updated_at?: string;
    /** Only set on products kept in code. */
    image_alt?: string;
    image_position?: string;
    image_fit?: 'cover' | 'contain';
}

/** Throws when Supabase is configured but unreachable, so callers can tell "empty" from "failed". */
async function fetchRows<T>(path: string): Promise<T[]> {
    if (!SUPABASE_URL || !SUPABASE_KEY) {
        console.warn(`Supabase env vars are not set; ${path.split('?')[0]} returns no rows.`);
        return [];
    }
    const response = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
        headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` },
        next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!response.ok) throw new Error(`Supabase ${path.split('?')[0]} failed: ${response.status}`);
    const rows: unknown = await response.json();
    return Array.isArray(rows) ? (rows as T[]) : [];
}

export const fetchCategories = () => fetchRows<Category>('kalangan_categories?select=id,category_name&order=category_name');

/** A product as stored: the owner can leave the description or category empty. */
export type ProductRow = Omit<Product, 'description' | 'category_id'> & { description: string | null; category_id: string | null };

/** Reads the table, not the get_products_by_category RPC: that one returns only best sellers. */
export const fetchProducts = () => fetchRows<ProductRow>(
    'kalangan_products?select=id,name,description,show_description,image_url,best_seller,price,in_stock,category_id,created_at&order=best_seller.desc,created_at.desc',
);
