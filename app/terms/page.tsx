import PolicyPage from '@/components/PolicyPage';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
    title: "Terms and Conditions",
    description: "The terms for ordering from Kalangan Handmade: product variations, prices, order confirmation, delivery times and returns.",
    path: '/terms',
});

export default function Page() {
    return (
        <PolicyPage title="Terms and Conditions" path="/terms" sections={[
        ["Agreement to Terms", "By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service."],
        ["Product Information", "All products sold on this website are handcrafted and unique. Slight variations in color, size, and design may occur and are part of the charm of handmade items. We strive to ensure product descriptions and images are accurate."],
        ["Pricing and Availability", "All prices are subject to change without notice. We reserve the right to limit quantities and discontinue any product. Products are offered on an as-available basis."],
        ["Order Acceptance", "We reserve the right to refuse or cancel any order. Confirmation of an order is not an acceptance of an offer to sell but, rather, an invitation to make an offer."],
        ["Shipping and Delivery", "Orders are typically shipped within 5-7 business days. Delivery times are estimates and not guaranteed. We are not responsible for delays caused by shipping partners or unforeseen circumstances."],
        ["Returns and Refunds", "Items can be returned within 7 days of receipt if they are defective or damaged. Customized items cannot be returned unless they have manufacturing defects."],
        ["Limitation of Liability", "Kalangan is not liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of or inability to use the materials or services."],
        ["Changes to Terms", "We reserve the right to modify these terms at any time. Your continued use of the site following the posting of revised Terms means that you accept and agree to the changes."],
        ]} />
    );
}
