import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
    return (
        <div className="wrap py-24 text-center">
            <h1 className="text-5xl">We can’t find that page</h1>
            <p className="mx-auto mt-4 max-w-md">The link may be old, or the product may no longer be available.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link href="/products" className="btn btn-kumkum">See all products</Link>
                <Link href="/" className="btn btn-line text-kumkum">Go to the homepage</Link>
            </div>
        </div>
    );
}
