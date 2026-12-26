'use client';

import { useSyncExternalStore } from 'react';

/** The customer's order list. Kept in localStorage so it survives moving between pages. */
export type OrderItem = { id: string; title: string; url: string; qty: number; /** Missing when the price is given on request. */ price?: number };

const KEY = 'kalangan-order';
const EMPTY: OrderItem[] = [];
let items: OrderItem[] | null = null;
const listeners = new Set<() => void>();

const isItem = (value: unknown): value is OrderItem => {
    const v = value as OrderItem;
    return !!v && typeof v.id === 'string' && typeof v.title === 'string' && typeof v.url === 'string' && Number.isInteger(v.qty) && v.qty > 0
        && (v.price === undefined || typeof v.price === 'number');
};

function read(): OrderItem[] {
    if (items === null) {
        try {
            const saved: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]');
            items = Array.isArray(saved) ? saved.filter(isItem) : EMPTY;
        } catch {
            items = EMPTY;
        }
    }
    return items;
}

function write(next: OrderItem[]) {
    items = next;
    try {
        localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
        // Private browsing or storage full: the list still works on this page.
    }
    listeners.forEach(listener => listener());
}

function subscribe(listener: () => void) {
    const onStorage = (event: StorageEvent) => {
        if (event.key === KEY || event.key === null) {
            items = null;
            listener();
        }
    };
    listeners.add(listener);
    window.addEventListener('storage', onStorage);
    return () => {
        listeners.delete(listener);
        window.removeEventListener('storage', onStorage);
    };
}

export const useOrder = () => useSyncExternalStore(subscribe, read, () => EMPTY);

export function setQuantity(item: Omit<OrderItem, 'qty'>, qty: number) {
    const current = read();
    if (qty <= 0) return write(current.filter(i => i.id !== item.id));
    const exists = current.some(i => i.id === item.id);
    write(exists ? current.map(i => (i.id === item.id ? { ...i, ...item, qty } : i)) : [...current, { ...item, qty }]);
}

export const clearOrder = () => write([]);
