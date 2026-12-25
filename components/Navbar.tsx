'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, Menu, X } from 'lucide-react';

export type NavCategory = { slug: string; name: string };

const links = [
    { href: '/products', label: 'All products' },
    { href: '/bulk-orders', label: 'Bulk orders' },
    { href: '/about', label: 'Our story' },
    { href: '/contact', label: 'Contact' },
];

export default function Navbar({ categories }: { categories: NavCategory[] }) {
    const pathname = usePathname();
    const [open, setOpen] = useState<'menu' | 'categories' | null>(null);
    const ref = useRef<HTMLElement>(null);

    useEffect(() => {
        if (!open) return;
        const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(null);
        const onPointer = (event: PointerEvent) => {
            if (!ref.current?.contains(event.target as Node)) setOpen(null);
        };
        document.addEventListener('keydown', onKey);
        document.addEventListener('pointerdown', onPointer);
        return () => {
            document.removeEventListener('keydown', onKey);
            document.removeEventListener('pointerdown', onPointer);
        };
    }, [open]);

    const close = () => setOpen(null);
    const current = (href: string) => (pathname === href ? 'page' as const : undefined);

    return (
        <header ref={ref} className="sticky top-0 z-40 bg-paper">
            <div className="wrap flex items-center justify-between gap-4 py-2.5">
                <Link href="/" onClick={close} className="flex items-center gap-3">
                    <Image src="/logo.png" alt="" width={48} height={48} className="size-12 rounded-full" priority />
                    <span className="leading-tight">
                        <span className="block font-display text-2xl text-kumkum" lang="mr">कलांगण</span>
                        <span className="block text-sm text-soft">Kalangan Handmade</span>
                    </span>
                </Link>

                <nav aria-label="Main" className="hidden md:flex items-center gap-1 font-bold">
                    <div className="relative">
                        <button
                            type="button"
                            aria-expanded={open === 'categories'}
                            aria-controls="category-menu"
                            onClick={() => setOpen(open === 'categories' ? null : 'categories')}
                            className="flex items-center gap-1 whitespace-nowrap px-2 py-2.5 lg:px-4 hover:text-kumkum"
                        >
                            Shop by type
                            <ChevronDown size={18} aria-hidden="true" className={open === 'categories' ? 'rotate-180' : ''} />
                        </button>
                        <ul id="category-menu" hidden={open !== 'categories'} className="cut absolute left-0 top-full w-64 bg-white py-2 shadow-xl stitch">
                            {categories.map(({ slug, name }) => (
                                <li key={slug}>
                                    <Link href={`/${slug}`} onClick={close} aria-current={current(`/${slug}`)} className="block px-5 py-2.5 hover:bg-mat aria-[current=page]:text-kumkum">
                                        {name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                    {links.map(({ href, label }) => (
                        <Link key={href} href={href} onClick={close} aria-current={current(href)} className="whitespace-nowrap px-2 py-2.5 hover:text-kumkum lg:px-4 aria-[current=page]:text-kumkum">
                            {label}
                        </Link>
                    ))}
                </nav>

                <button
                    type="button"
                    aria-expanded={open === 'menu'}
                    aria-controls="mobile-menu"
                    onClick={() => setOpen(open === 'menu' ? null : 'menu')}
                    className="md:hidden flex items-center gap-2 min-h-12 px-2 font-bold"
                >
                    {open === 'menu' ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
                    Menu
                </button>
            </div>

            <nav id="mobile-menu" aria-label="Mobile" hidden={open !== 'menu'} className="md:hidden wrap pb-5 max-h-[75dvh] overflow-y-auto">
                <ul className="stitch-top pt-2 font-bold">
                    {[...links, ...categories.map(c => ({ href: `/${c.slug}`, label: c.name }))].map(({ href, label }) => (
                        <li key={href}>
                            <Link href={href} onClick={close} aria-current={current(href)} className="block py-2.5 aria-[current=page]:text-kumkum">
                                {label}
                            </Link>
                        </li>
                    ))}
                </ul>
            </nav>
            <div className="zari-thin" aria-hidden="true" />
        </header>
    );
}
