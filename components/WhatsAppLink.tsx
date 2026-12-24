'use client';

import type { ReactNode } from 'react';
import { whatsappUrl } from '@/config/seo';
import { trackEvent } from '@/lib/analytics';
import WhatsAppIcon from './WhatsAppIcon';

export default function WhatsAppLink({ children, message, context, className = 'btn btn-leaf' }: {
    children: ReactNode;
    message?: string;
    context: string;
    className?: string;
}) {
    return (
        <a href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer" className={className} onClick={() => trackEvent({ name: 'whatsapp_click', context })}>
            <WhatsAppIcon />
            {children}
        </a>
    );
}
