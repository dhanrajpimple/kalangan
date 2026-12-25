export type GuideSection = {
    heading: string;
    text?: string;
    /** Each row is Marathi (or a short label) and its explanation. */
    rows?: { label: string; note: string; lang?: 'mr' }[];
};

export type Guide = {
    slug: string;
    title: string;
    heading: string;
    description: string;
    intro: string;
    image: string;
    imageAlt: string;
    published: string;
    /** Category pages this guide belongs to. */
    categories: string[];
    sections: GuideSection[];
};

const mr = (label: string, note: string) => ({ label, note, lang: 'mr' as const });

export const guides: Guide[] = [
    {
        slug: 'marathi-name-plate-ideas-for-home',
        title: 'Marathi Name Plate Ideas for Home',
        heading: 'What to write on a Marathi name plate',
        description: 'Marathi name plate wording for your home: family names, couple names, house names like स्वप्नपूर्ती, and a spelling checklist to use before you order.',
        intro: 'A name plate has room for only a few words, so it helps to decide on them before you look at designs. These are common ways to write a family name in Marathi, with house names and a checklist.',
        image: '/products/family-nameplate-marathi.webp',
        imageAlt: 'Marathi name plate that reads Anandi Ghar, with the family name below, held up in two hands',
        published: '2026-12-24',
        categories: ['customized-nameplates'],
        sections: [
            { heading: 'Family name wording', text: 'Replace पवार with your own surname.', rows: [
                mr('श्री आणि सौ पवार', 'Mr and Mrs Pawar'), mr('पवार परिवार', 'The Pawar family'), mr('पवार निवास', 'Pawar residence'),
                mr('अनिल पवार आणि परिवार', 'Anil Pawar and family'), mr('हो, श्री आणि सौ पवार इथेच राहतात', 'Yes, Mr and Mrs Pawar live right here'),
            ] },
            { heading: 'House names in Marathi', rows: [
                mr('आनंदी घर', 'Happy home'), mr('स्वप्नपूर्ती', 'A dream come true'), mr('आशीर्वाद', 'Blessing'), mr('मातोश्री', 'A respectful word for mother'),
                mr('सावली', 'Shade, or shelter'), mr('समाधान', 'Contentment'),
            ] },
            { heading: 'Flat number: Marathi or English digits?', text: 'Marathi digits such as १००१ match Marathi lettering well. If couriers and delivery riders use the name plate to find you, English digits are easier for everyone to read. You can also use both.' },
            { heading: 'Spelling checklist', rows: [
                { label: 'Vowels', note: 'Check short and long vowels, as in पाटील.' },
                { label: 'Order of names', note: 'Decide whose name comes first, and whether to include children or parents.' },
                { label: 'Titles', note: 'Decide on श्री, सौ or डॉ. before the design is made.' },
                { label: 'Typed text', note: 'Send the wording as typed text, not only as a photo of handwriting.' },
            ] },
            { heading: 'Size', text: 'Measure the wall next to your door first. Our name plates come in 10 × 7 inch, which suits two or three short lines, and 9 × 11 inch, which has room for a longer line and a flat number.' },
        ],
    },
    {
        slug: 'return-gifts-for-haldi-kunku-and-housewarming',
        title: 'Handmade Return Gift Ideas',
        heading: 'Handmade return gifts for haldi-kunku, housewarming and weddings',
        description: 'Handmade return gift ideas for haldi-kunku, griha pravesh, barse and weddings, with how many to order and when to order them.',
        intro: 'A good return gift is small, easy to carry home and useful or meaningful afterwards. These are the small pieces we make, with the occasions they suit.',
        image: '/products/swami-samarth-table-top-frame.webp',
        imageAlt: 'Red Shree Swami Samarth table top frame on a small easel, suitable as a return gift',
        published: '2026-12-24',
        categories: ['table-top-frames', 'customized-magnets'],
        sections: [
            { heading: 'Gift ideas', text: 'Send us the design and quantity on WhatsApp and we will tell you the price.', rows: [
                { label: 'Fridge magnets', note: 'City names in the style of a railway station sign. Good for a farewell, or for guests from your home town.' },
                { label: 'Swami Samarth table top frame', note: 'For a puja, housewarming or haldi-kunku.' },
                { label: 'Vitthal Mauli table top frame', note: 'For Ashadhi Ekadashi, a puja or griha pravesh.' },
                { label: 'Mini 4 × 4 inch photo frame', note: 'With a photo of the child or couple, for grandparents and close family.' },
            ] },
            { heading: 'How many to order', text: 'Count families instead of guests for a housewarming, and count each woman invited for haldi-kunku. Then add about one extra for every ten, for people who come unannounced.' },
            { heading: 'When to order', text: 'Custom orders usually take 7 to 10 days. For larger quantities, message us as soon as the date is fixed so we can confirm the time. Orders increase before Makar Sankranti, Diwali and the wedding season.' },
        ],
    },
];
