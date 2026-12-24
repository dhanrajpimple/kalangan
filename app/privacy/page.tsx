import PolicyPage from '@/components/PolicyPage';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
    title: "Privacy Policy",
    description: "How Kalangan Handmade collects, uses and protects the details you share when you order handmade frames, nameplates and gifts.",
    path: '/privacy',
});

export default function Page() {
    return (
        <PolicyPage title="Privacy Policy" path="/privacy" sections={[
        ["Information We Collect", "We collect information you provide to us when placing an order, including your name, address, phone number, and email address. This information is necessary to process and deliver your orders."],
        ["How We Use Your Information", "Your information is used to process orders, send confirmations, and communicate about your purchase. We may also use it to improve our products and services and to contact you about future offerings."],
        ["Data Security", "We take appropriate security measures to protect your personal information. However, no method of transmission over the Internet is 100% secure. We cannot guarantee absolute security."],
        ["Sharing Your Information", "We do not sell or share your personal information with third parties, except as necessary to process your order (such as with shipping partners) or as required by law."],
        ["Cookies", "We may use cookies to enhance your browsing experience. You can disable cookies through your browser settings, though this may affect functionality."],
        ["Third-Party Links", "Our website may contain links to third-party websites. We are not responsible for the privacy practices of external sites. Please review their privacy policies before sharing information."],
        ["Contact Us", "If you have questions about our privacy practices, please contact us via WhatsApp at +91 98332 91030 or email us at kalanganhandmade@gmail.com."],
        ["Policy Updates", "We reserve the right to update this privacy policy at any time. Changes will be effective immediately upon posting to the website."],
        ]} />
    );
}
