import Image from 'next/image';
import Link from 'next/link';
import type { CategoryPage } from '@/config/categoryPages';

export default function CategoryCard({ page }: { page: CategoryPage }) {
    return (
        <Link href={`/${page.slug}`} className="group block">
            <span className="relative block aspect-[4/5] overflow-hidden bg-mat cut">
                <Image src={page.image} alt="" fill sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 270px" className="object-cover transition-transform duration-300 group-hover:scale-[1.03]" style={{ objectPosition: page.imagePosition }} />
                <span className="zari-thin absolute inset-x-0 bottom-0" aria-hidden="true" />
            </span>
            <span className="mt-3 block font-display text-xl leading-tight group-hover:text-kumkum sm:text-2xl">{page.name}</span>
            <span className="mt-1 block leading-snug text-soft">{page.blurb}</span>
        </Link>
    );
}
