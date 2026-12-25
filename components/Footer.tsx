import Link from 'next/link';
import Rangoli from './Rangoli';
import { SITE_CONFIG, whatsappUrl } from '@/config/seo';
import { categoryPages } from '@/config/categoryPages';

const help = [
    ['Our story', '/about'],
    ['Guides', '/guides'],
    ['Contact', '/contact'],
    ['Returns and refunds', '/refund'],
    ['Terms', '/terms'],
    ['Privacy', '/privacy'],
] as const;

export default function Footer() {
    return (
        <footer className="relative overflow-hidden bg-wine-deep text-white">
            <div className="zari" aria-hidden="true" />
            <Rangoli className="absolute -right-28 -bottom-28 size-96 text-white/10" />
            <div className="wrap relative grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
                <div>
                    <p className="font-display text-4xl" lang="mr">कलांगण</p>
                    <p className="mt-3 max-w-xs text-white/80">Frames, nameplates and gifts made by hand in Mumbai and sent across India.</p>
                </div>
                <nav aria-labelledby="footer-shop">
                    <h2 id="footer-shop" className="text-xl text-zari">Shop</h2>
                    <ul className="mt-2">
                        <li><Link href="/products" className="block py-1.5 hover:underline">All products</Link></li>
                        <li><Link href="/bulk-orders" className="block py-1.5 hover:underline">Bulk orders</Link></li>
                        {categoryPages.map(({ slug, name }) => (
                            <li key={slug}><Link href={`/${slug}`} className="block py-1.5 hover:underline">{name}</Link></li>
                        ))}
                    </ul>
                </nav>
                <nav aria-labelledby="footer-help">
                    <h2 id="footer-help" className="text-xl text-zari">Help</h2>
                    <ul className="mt-2">
                        {help.map(([label, href]) => (
                            <li key={href}><Link href={href} className="block py-1.5 hover:underline">{label}</Link></li>
                        ))}
                    </ul>
                </nav>
                <div>
                    <h2 className="text-xl text-zari">Talk to us</h2>
                    <ul className="mt-2">
                        <li><a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="block py-1.5 hover:underline">WhatsApp {SITE_CONFIG.phoneDisplay}</a></li>
                        <li><a href={`mailto:${SITE_CONFIG.email}`} className="block py-1.5 hover:underline break-all">{SITE_CONFIG.email}</a></li>
                        <li><a href={SITE_CONFIG.instagram} target="_blank" rel="noopener noreferrer" className="block py-1.5 hover:underline">Instagram @__kalangan_</a></li>
                        <li className="py-1.5 text-white/80">{SITE_CONFIG.hours}</li>
                    </ul>
                </div>
            </div>
            <div className="wrap relative flex flex-wrap justify-between gap-2 border-t border-white/20 py-5 pb-24 text-sm text-white/80 sm:pb-5 sm:pr-20">
                <p>© {new Date().getFullYear()} Kalangan Handmade</p>
                <p>Website by <a href="https://dhanrajpimple.vercel.app/" target="_blank" rel="noopener noreferrer" className="underline">Dhanraj Pimple</a></p>
            </div>
        </footer>
    );
}
