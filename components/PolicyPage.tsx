import type { ReactNode } from 'react';
import Breadcrumbs from './Breadcrumbs';

export default function PolicyPage({ title, path, sections }: { title: string; path: string; sections: [heading: string, body: ReactNode][] }) {
    return (
        <div className="wrap pb-20">
            <Breadcrumbs items={[{ name: title, path }]} />
            <h1 className="pt-4 text-[clamp(2.1rem,1.4rem+3vw,3.5rem)]">{title}</h1>
            <div className="mt-10 max-w-prose space-y-9">
                {sections.map(([heading, body]) => (
                    <section key={heading}>
                        <h2 className="mb-2 text-2xl">{heading}</h2>
                        {typeof body === 'string' ? <p>{body}</p> : body}
                    </section>
                ))}
            </div>
        </div>
    );
}
