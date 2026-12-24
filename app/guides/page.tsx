import Image from 'next/image';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import { guides } from '@/config/guides';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
    title: 'Marathi Wording and Gift Guides',
    description: 'Short guides from Kalangan Handmade: karwali badge names, Marathi name plate wording, and return gift ideas for haldi-kunku and housewarming.',
    path: '/guides',
});

export default function Guides() {
    return (
        <div className="wrap pb-20">
            <Breadcrumbs items={[{ name: 'Guides', path: '/guides' }]} />
            <h1 className="pt-2 text-[clamp(2.1rem,1.4rem+3.2vw,3.75rem)]">Wording and gift guides</h1>
            <ul className="mt-10 grid gap-10 md:grid-cols-3">
                {guides.map(guide => (
                    <li key={guide.slug} className="group relative">
                        <div className="print">
                            <Image src={guide.image} alt="" width={600} height={450} sizes="(max-width: 768px) 90vw, 340px" className="aspect-[4/3] w-full object-cover" />
                        </div>
                        <h2 className="mt-4 text-2xl"><Link href={`/guides/${guide.slug}`} className="after:absolute after:inset-0 group-hover:text-kumkum">{guide.heading}</Link></h2>
                    </li>
                ))}
            </ul>
        </div>
    );
}
