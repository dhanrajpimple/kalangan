import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/services/supabaseServer';
import { generateSlug } from '@/lib/slugUtils';
import { hasPrice, priceLabel, productAlt, productTitle } from '@/lib/product';
import { absoluteUrl } from '@/config/seo';
import OrderButton from './OrderButton';

export const orderItem = (product: Product) => ({
    id: product.id,
    title: productTitle(product),
    price: hasPrice(product.price) ? product.price : undefined,
    url: absoluteUrl(`/products/${generateSlug(product.name, product.id)}`),
});

export default function ProductCard({ product, eager = false, heading: Heading = 'h3' }: { product: Product; eager?: boolean; heading?: 'h2' | 'h3' }) {
    // Database photos vary in shape, so show them whole on the mount instead of cropping names off.
    const contain = (product.image_fit ?? (product.image_url?.startsWith('http') ? 'contain' : 'cover')) === 'contain';

    return (
        <article className="group relative flex flex-col">
            <div className="print">
                <div className="relative aspect-square overflow-hidden bg-mat">
                    <Image
                        src={product.image_url || '/logo.png'}
                        alt={productAlt(product)}
                        fill
                        sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 270px"
                        loading={eager ? 'eager' : 'lazy'}
                        className={`${contain ? 'object-contain' : 'object-cover'} transition-transform duration-300 group-hover:scale-[1.03] ${product.in_stock ? '' : 'opacity-60'}`}
                        style={{ objectPosition: product.image_position }}
                    />
                </div>
            </div>
            <div className="flex flex-1 flex-col items-start gap-2 pt-4">
                <Heading className="!font-body !font-bold text-base leading-snug sm:text-lg">
                    {/* The link covers the photo and title; the order button sits above it. */}
                    <Link href={`/products/${generateSlug(product.name, product.id)}`} className="after:absolute after:inset-0 group-hover:text-kumkum">
                        {/* Keep "Pop-Up" on one line */}
                        {productTitle(product).split(/(\S+-\S+)/).map((part, index) =>
                            index % 2 ? <span key={index} className="whitespace-nowrap">{part}</span> : part)}
                    </Link>
                </Heading>
                <p className={hasPrice(product.price) ? 'text-lg font-bold text-kumkum' : 'text-soft'}>{priceLabel(product.price)}</p>
                <div className="relative z-10 mt-auto pt-1">
                    <OrderButton item={orderItem(product)} inStock={product.in_stock} />
                </div>
            </div>
        </article>
    );
}
