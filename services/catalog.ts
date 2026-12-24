import { staticProducts } from '@/config/staticProducts';
import { categoryPages, type CategoryPage } from '@/config/categoryPages';
import { fetchCategories, fetchProducts, type Category, type Product } from './supabaseServer';

const normalize = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

/** Match a database category to its landing page: by known ID first, then by name. */
export function pageForCategory(category: Category): CategoryPage | undefined {
    const name = normalize(category.category_name);
    return (
        categoryPages.find(page => page.categoryId === category.id) ??
        categoryPages.find(page => page.matchTerms.some(term => name.includes(term)))
    );
}

/** All products. If Supabase is down, the products kept in code still show. */
export async function getAllProducts(): Promise<Product[]> {
    try {
        return [...(await fetchProducts()), ...staticProducts];
    } catch (error) {
        console.error('Could not load products from Supabase:', error);
        return staticProducts;
    }
}

export async function getCategories(): Promise<Category[]> {
    try {
        const rows = await fetchCategories();
        if (rows.length > 0) return rows;
    } catch (error) {
        console.error('Could not load categories from Supabase:', error);
    }
    return categoryPages.map(page => ({ id: page.categoryId, category_name: page.name }));
}

export async function getProductsForPage(page: CategoryPage): Promise<Product[]> {
    const [categories, products] = await Promise.all([getCategories(), getAllProducts()]);
    const ids = new Set([
        page.categoryId,
        ...categories.filter(c => pageForCategory(c)?.slug === page.slug).map(c => c.id),
    ]);
    return products.filter(product => ids.has(product.category_id));
}

/** Lets a Supabase failure throw, so an outage never turns a real product into a cached 404. */
export async function getProductById(id: string): Promise<Product | null> {
    const local = staticProducts.find(product => product.id === id);
    if (local) return local;
    return (await fetchProducts()).find(product => product.id === id) ?? null;
}
