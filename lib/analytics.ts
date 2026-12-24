import { track } from '@vercel/analytics';

type AnalyticsEvent =
    | { name: 'select_product'; productName: string; productId: string }
    | { name: 'begin_order'; itemCount: number }
    | { name: 'whatsapp_click'; context: string };

export function trackEvent({ name, ...properties }: AnalyticsEvent): void {
    try {
        track(name, properties);
    } catch {
        // Analytics must never break ordering.
    }
}
