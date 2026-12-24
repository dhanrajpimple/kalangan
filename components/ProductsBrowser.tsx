'use client';

import { useState } from 'react';
import type { Category, Product } from '@/services/supabaseServer';
import ProductCard from './ProductCard';
import ProductGrid from './ProductGrid';

/** All products are in the HTML; the buttons only hide the ones that do not match. */
export default function ProductsBrowser({ products, categories }: { products: Product[]; categories: Category[] }) {
    const [selected, setSelected] = useState<string | null>(null);
    const shown = selected ? products.filter(product => product.category_id === selected) : products;
    const used = categories.filter(category => products.some(product => product.category_id === category.id));

    return (
        <>
            <div role="group" aria-label="Filter products by type" className="mb-10 flex flex-wrap gap-2">
                {[{ id: null, category_name: 'Everything' }, ...used].map(({ id, category_name }) => (
                    <button key={id ?? 'all'} type="button" aria-pressed={selected === id} onClick={() => setSelected(id)} className="cut min-h-11 border-2 border-kumkum px-4 font-bold text-kumkum hover:bg-mat aria-pressed:bg-kumkum aria-pressed:text-white">
                        {category_name}
                    </button>
                ))}
            </div>
            <p className="sr-only" role="status">{shown.length} products shown</p>
            <ProductGrid>{shown.map((product, index) => <ProductCard key={product.id} product={product} eager={index < 4} heading="h2" />)}</ProductGrid>
        </>
    );
}
