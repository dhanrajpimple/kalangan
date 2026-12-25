import Image from 'next/image';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import Reviews from '@/components/Reviews';
import WhatsAppLink from '@/components/WhatsAppLink';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
    title: 'Our Story: Handmade Gifts from Mumbai',
    description: 'Kalangan (कलांगण) is a handmade gift business in Mumbai. We make customized frames, Marathi nameplates and fridge magnets for families.',
    path: '/about',
});

export default function About() {
    return (
        <>
            <div className="wrap">
                <Breadcrumbs items={[{ name: 'Our story', path: '/about' }]} />
                <div className="grid items-center gap-12 pb-20 pt-4 md:grid-cols-[1.1fr_1fr]">
                    <div>
                        <h1 className="text-[clamp(2.1rem,1.4rem+3.2vw,3.75rem)]">Gifts made by hand, with your names on them</h1>
                        <div className="mt-6 max-w-prose space-y-4 text-lg">
                            <p><strong lang="mr" className="text-kumkum">कलांगण</strong> is a handmade gift business in Mumbai. We make customized frames, nameplates, fridge magnets and other gifts.</p>
                            <p>Much of our work is in Marathi: a family’s name for the front door, the couple’s names on a wedding frame, a shlok for the wall. Many of our nameplates and wedding frames use the look of a Paithani saree border.</p>
                            <p>We also make return gifts for weddings, engagements, housewarmings, festivals, baby showers, haldi-kunku and anniversaries. You choose the names, photos and wording, and we make each piece to match.</p>
                        </div>
                        <div className="mt-8 flex flex-wrap gap-3">
                            <Link href="/products" className="btn btn-kumkum">See all products</Link>
                            <WhatsAppLink context="about">Talk to us</WhatsAppLink>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 items-start gap-5">
                        <div className="print col-span-2 -rotate-1">
                            <Image src="/products/family-nameplate-marathi.webp" alt="Two hands holding a framed Marathi nameplate that reads Anandi Ghar, with city buildings behind" width={1400} height={1152} sizes="(max-width: 768px) 90vw, 500px" preload className="h-auto w-full" />
                        </div>
                        <div className="print rotate-2">
                            <Image src="/products/marathi-wedding-frame.webp" alt="Wedding frame with the couple’s names in Marathi, their photo, wedding date and pearl strings" width={600} height={400} sizes="(max-width: 768px) 45vw, 240px" className="aspect-[3/2] w-full object-cover" style={{ objectPosition: '50% 30%' }} />
                        </div>
                        <div className="print -rotate-1">
                            <Image src="/products/vitthal-mauli-table-top-frame.webp" alt="Vitthal Mauli table top frame on a small easel" width={600} height={600} sizes="(max-width: 768px) 45vw, 240px" className="aspect-square w-full object-cover" style={{ objectPosition: '50% 70%' }} />
                        </div>
                    </div>
                </div>
            </div>
            <Reviews />
        </>
    );
}
