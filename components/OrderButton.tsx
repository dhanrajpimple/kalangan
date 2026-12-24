'use client';

import { Minus, Plus } from 'lucide-react';
import { setQuantity, useOrder, type OrderItem } from '@/lib/orderStore';
import { trackEvent } from '@/lib/analytics';

type Item = Omit<OrderItem, 'qty'>;

export function QuantityStepper({ item, qty }: { item: Item; qty: number }) {
    return (
        <div className="cut inline-flex items-center border-2 border-kumkum bg-white text-ink">
            <button type="button" onClick={() => setQuantity(item, qty - 1)} aria-label={qty === 1 ? `Remove ${item.title} from order` : `One less ${item.title}`} className="grid size-11 place-items-center text-kumkum">
                <Minus size={18} aria-hidden="true" />
            </button>
            <span className="min-w-8 text-center font-bold" aria-live="polite" aria-label={`Quantity ${qty}`}>{qty}</span>
            <button type="button" onClick={() => setQuantity(item, qty + 1)} aria-label={`One more ${item.title}`} className="grid size-11 place-items-center text-kumkum">
                <Plus size={18} aria-hidden="true" />
            </button>
        </div>
    );
}

export default function OrderButton({ item, inStock, large = false }: { item: Item; inStock: boolean; large?: boolean }) {
    const qty = useOrder().find(i => i.id === item.id)?.qty ?? 0;

    if (!inStock) return <p className="font-bold text-soft">Out of stock</p>;
    if (qty > 0) return <QuantityStepper item={item} qty={qty} />;
    return (
        <button
            type="button"
            onClick={() => {
                setQuantity(item, 1);
                trackEvent({ name: 'select_product', productName: item.title, productId: item.id });
            }}
            className={large ? 'btn btn-kumkum' : 'btn btn-line text-kumkum !px-4 !py-1.5'}
        >
            Add to order<span className="sr-only">: {item.title}</span>
        </button>
    );
}
