'use client';

import { useRef, useState, type FormEvent } from 'react';
import { X } from 'lucide-react';
import { clearOrder, useOrder } from '@/lib/orderStore';
import { whatsappUrl } from '@/config/seo';
import { formatPrice } from '@/lib/product';
import { trackEvent } from '@/lib/analytics';
import { QuantityStepper } from './OrderButton';
import WhatsAppIcon from './WhatsAppIcon';
import WhatsAppLink from './WhatsAppLink';

/** Floating WhatsApp button, order bar and order form. Mounted once, in the root layout. */
export default function OrderPanel() {
    const items = useOrder();
    const dialog = useRef<HTMLDialogElement>(null);
    const [form, setForm] = useState({ name: '', address: '', notes: '' });
    const [showErrors, setShowErrors] = useState(false);
    const [sentUrl, setSentUrl] = useState<string | null>(null);

    const count = items.reduce((sum, item) => sum + item.qty, 0);
    const total = items.reduce((sum, item) => sum + (item.price ?? 0) * item.qty, 0);
    const hasUnpriced = items.some(item => item.price === null);
    const missing = { name: !form.name.trim(), address: !form.address.trim() };

    const openDialog = () => {
        setSentUrl(null);
        setShowErrors(false);
        dialog.current?.showModal();
        trackEvent({ name: 'begin_order', itemCount: count });
    };
    const close = () => dialog.current?.close();

    const submit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setShowErrors(true);
        if (missing.name || missing.address) {
            event.currentTarget.querySelector<HTMLElement>(missing.name ? '#order-name' : '#order-address')?.focus();
            return;
        }
        const lines = items.map(item => `• ${item.title} × ${item.qty}${item.price === null ? '' : ` (${formatPrice(item.price)} each)`}\n  ${item.url}`);
        const message = [
            'Hi Kalangan, I would like to order:',
            lines.join('\n'),
            total > 0 && `Total: ${formatPrice(total)}${hasUnpriced ? ' + items to be priced' : ''} (before delivery)`,
            `Name: ${form.name.trim()}\nAddress: ${form.address.trim()}`,
            form.notes.trim() && `Customization: ${form.notes.trim()}`,
        ].filter(Boolean).join('\n\n');
        const url = whatsappUrl(message);
        trackEvent({ name: 'whatsapp_click', context: 'order_form' });
        window.open(url, '_blank', 'noopener,noreferrer');
        setSentUrl(url);
    };

    const field = (key: keyof typeof form) => ({
        value: form[key],
        onChange: (event: { target: { value: string } }) => setForm({ ...form, [key]: event.target.value }),
    });

    return (
        <aside aria-label="Order and chat">
            <WhatsAppLink context="floating_button" className="fixed bottom-5 right-5 z-30 grid size-14 place-items-center rounded-full bg-leaf text-white shadow-lg hover:bg-[#0a5a32]">
                <span className="sr-only">Chat on WhatsApp</span>
            </WhatsAppLink>

            {count > 0 && (
                <button type="button" onClick={openDialog} className="btn btn-kumkum fixed bottom-5 left-5 right-24 z-30 shadow-lg sm:right-auto">
                    Review order ({count} {count === 1 ? 'item' : 'items'})
                </button>
            )}

            <dialog
                ref={dialog}
                aria-labelledby="order-title"
                onClick={event => event.target === dialog.current && close()}
                className="m-auto w-[min(34rem,100%-1.5rem)] max-h-[92dvh] overflow-y-auto bg-paper text-ink cut p-0"
            >
                <div className="zari-thin" aria-hidden="true" />
                <div className="p-5 sm:p-7">
                    <div className="flex items-start justify-between gap-4">
                        <h2 id="order-title" className="text-3xl">{sentUrl ? 'Check WhatsApp' : 'Your order'}</h2>
                        <button type="button" onClick={close} aria-label="Close" className="grid size-11 shrink-0 place-items-center"><X aria-hidden="true" /></button>
                    </div>

                    {sentUrl ? (
                        <div className="mt-3 space-y-4">
                            <p>Your order is written out in WhatsApp. Press send there, and we will reply to confirm the design, price and delivery. You can add your photos in the same chat.</p>
                            <div className="flex flex-wrap gap-3">
                                <a href={sentUrl} target="_blank" rel="noopener noreferrer" className="btn btn-leaf"><WhatsAppIcon />Open WhatsApp again</a>
                                <button type="button" onClick={() => { clearOrder(); close(); }} className="btn btn-line text-kumkum">Sent, clear my order</button>
                            </div>
                        </div>
                    ) : items.length === 0 ? (
                        <p className="mt-3">Your order is empty. Close this and add a product first.</p>
                    ) : (
                        <form onSubmit={submit} noValidate>
                            <ul className="mt-3">
                                {items.map(({ qty, ...item }) => (
                                    <li key={item.id} className="stitch-top flex items-center justify-between gap-3 py-3">
                                        <span>
                                            <span className="block font-bold leading-snug">{item.title}</span>
                                            <span className="text-soft">{item.price === null ? 'Price on request' : formatPrice(item.price * qty)}</span>
                                        </span>
                                        <QuantityStepper item={item} qty={qty} />
                                    </li>
                                ))}
                            </ul>
                            {total > 0 && (
                                <p className="stitch-top flex justify-between py-3 font-bold">
                                    <span>Total before delivery{hasUnpriced && ', excluding unpriced items'}</span>
                                    <span>{formatPrice(total)}</span>
                                </p>
                            )}
                            <div className="space-y-4">
                                <div>
                                    <label htmlFor="order-name" className="font-bold">Your name</label>
                                    <input id="order-name" className="field" autoComplete="name" required aria-invalid={showErrors && missing.name} aria-describedby={showErrors && missing.name ? 'name-error' : undefined} {...field('name')} />
                                    {showErrors && missing.name && <p id="name-error" className="font-bold text-kumkum">Enter your name.</p>}
                                </div>
                                <div>
                                    <label htmlFor="order-address" className="font-bold">Delivery address with PIN code</label>
                                    <textarea id="order-address" rows={2} className="field" autoComplete="street-address" required aria-invalid={showErrors && missing.address} aria-describedby={showErrors && missing.address ? 'address-error' : undefined} {...field('address')} />
                                    {showErrors && missing.address && <p id="address-error" className="font-bold text-kumkum">Enter your delivery address.</p>}
                                </div>
                                <div>
                                    <label htmlFor="order-notes" className="font-bold">Names, date or message to add (optional)</label>
                                    <textarea id="order-notes" rows={2} className="field" {...field('notes')} />
                                </div>
                            </div>
                            <button type="submit" className="btn btn-leaf mt-5 w-full"><WhatsAppIcon />Send order on WhatsApp</button>
                            <p className="mt-2 text-sm text-soft">You pay nothing now. We confirm everything in the chat first.</p>
                        </form>
                    )}
                </div>
            </dialog>
        </aside>
    );
}
