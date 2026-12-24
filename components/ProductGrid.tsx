import type { ReactNode } from 'react';

export default function ProductGrid({ children }: { children: ReactNode }) {
    return <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 sm:gap-x-7 lg:grid-cols-4">{children}</div>;
}
