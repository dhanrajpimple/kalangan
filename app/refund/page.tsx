import PolicyPage from '@/components/PolicyPage';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
    title: "Returns and Refunds",
    description: "How returns, refunds and exchanges work at Kalangan Handmade, including damaged or faulty items and customized products.",
    path: '/refund',
});

export default function Page() {
    return (
        <PolicyPage title="Returns and Refunds" path="/refund" sections={[
        ["Return Eligibility", "Items can be returned within 7 days of delivery if they are defective, damaged, or do not match the product description. Customized or personalized items cannot be returned unless they have manufacturing defects."],
        ["How to Initiate a Return", "To return an item, contact us via WhatsApp at +91 98332 91030 with a photo of the product and the reason for return. We will provide you with return shipping instructions."],
        ["Shipping Costs", "For defective or damaged items, we cover the return shipping cost. For other returns, the customer is responsible for return shipping unless the return is due to our error."],
        ["Refund Processing", "Once we receive and inspect the returned item, we will process your refund within 7-10 business days. Refunds are issued to the original payment method."],
        ["Refund Conditions", "Items must be in original condition for refund. Items showing signs of use or damage from mishandling may be rejected or subject to a restocking fee."],
        ["Non-Returnable Items", (
            <ul key="list" className="list-disc space-y-1 pl-6">
                <li>Items purchased more than 7 days ago</li>
                <li>Customized or personalized products (unless defective)</li>
                <li>Items without original packaging</li>
                <li>Items showing signs of wear or damage from misuse</li>
            </ul>
        )],
        ["Exchanges", "We offer exchanges for defective items at no additional charge. Please contact us to arrange an exchange within 7 days of delivery."],
        ["Contact for Issues", "For any refund or return questions, contact us via WhatsApp at +91 98332 91030 or email kalanganhandmade@gmail.com."],
        ]} />
    );
}
