import Link from 'next/link';
import JsonLd from './JsonLd';
import { absoluteUrl } from '@/config/seo';

/** Visible trail plus matching BreadcrumbList data. The last item is the current page. */
export default function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
    const trail = [{ name: 'Home', path: '/' }, ...items];
    return (
        <nav aria-label="Breadcrumb" className="py-5 text-base text-soft">
            <JsonLd data={{
                '@context': 'https://schema.org',
                '@type': 'BreadcrumbList',
                itemListElement: trail.map((item, index) => ({ '@type': 'ListItem', position: index + 1, name: item.name, item: absoluteUrl(item.path) })),
            }} />
            <ol className="flex flex-wrap gap-x-2">
                {trail.map((item, index) => (
                    <li key={item.path} className="flex gap-x-2">
                        {index > 0 && <span aria-hidden="true">/</span>}
                        {index === trail.length - 1
                            ? <span aria-current="page">{item.name}</span>
                            : <Link href={item.path} className="underline underline-offset-4 hover:text-kumkum">{item.name}</Link>}
                    </li>
                ))}
            </ol>
        </nav>
    );
}
