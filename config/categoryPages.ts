export type CategoryPage = {
    slug: string;
    /** Supabase category ID this page shows. */
    categoryId: string;
    /** Fallback: match a database category by name (lowercase, no punctuation). */
    matchTerms: string[];
    /** Short name for menus and cards. */
    name: string;
    /** One line under the name on category cards. */
    blurb: string;
    /** Page <title>, without the brand suffix. */
    title: string;
    heading: string;
    description: string;
    intro: string;
    image: string;
    imageAlt: string;
    imagePosition?: string;
    sections: { title: string; text: string }[];
    occasions: string[];
    faqs: [question: string, answer: string][];
};

const DELIVERY_FAQ = (item: string): [string, string] => [
    `Do you deliver ${item} across India?`,
    'Yes. We are based in Mumbai and send orders all over India. Delivery is free within Dombivli. For other places we tell you the delivery charge on WhatsApp before you confirm.',
];

export const categoryPages: CategoryPage[] = [
    {
        slug: 'customized-nameplates',
        categoryId: 'e16ae4b4-0740-42db-8467-a6bbbbaa2931',
        matchTerms: ['nameplate', 'name plate'],
        name: 'Nameplates',
        blurb: 'Marathi and English door nameplates',
        title: 'Marathi Name Plates for Home, Paithani Design',
        heading: 'Marathi name plates for your home',
        description: 'Customized Marathi name plates for home with a Paithani border, from ₹650. Your family name and flat number, handmade in Mumbai, delivered across India.',
        intro: 'Your family name in Marathi or English, set in a frame for your front door. Our Paithani-style nameplates have a purple background and a woven-look gold border, and we can change the colour, wording and design.',
        image: '/products/paithani-marathi-nameplate.webp',
        imageAlt: 'Framed Marathi nameplate for the Pawar family with a purple background and Paithani border',
        sections: [
            { title: 'Marathi nameplates', text: 'Family names, “आनंदी घर”, “इथेच राहतात” or your own line, in Marathi lettering. Send the spelling exactly as you want it.' },
            { title: 'Nameplates for couples', text: 'Both names together, for newlyweds or a first home.' },
            { title: 'Flat and house numbers', text: 'Add the flat number below the family name, as in the Pawar nameplate shown here.' },
        ],
        occasions: ['Griha pravesh', 'Housewarming', 'Wedding gift', 'New flat', 'Anniversary', 'Diwali'],
        faqs: [
            ['Can I get a nameplate in Marathi?', 'Yes. Most of our nameplates are in Marathi, and English is available too. Send the exact spelling on WhatsApp.'],
            ['What sizes do nameplates come in?', 'The sizes in our collection are 10 × 7 inch and 9 × 11 inch. Ask us on WhatsApp if you need a different size.'],
            ['Can I change the colour and design?', 'Yes, colour and design can be customized. We confirm the final design and price with you before making it.'],
            DELIVERY_FAQ('nameplates'),
        ],
    },
    {
        slug: 'customized-frames',
        categoryId: 'f0987d80-7727-4b2f-8518-bf75188689f3',
        matchTerms: ['pop up', 'photo frame', 'custom frame', 'customized frame'],
        name: 'Pop-Up Photo Frames',
        blurb: 'Your photos, with one raised in front',
        title: 'Customized Pop-Up Photo Frames Online',
        heading: 'Customized pop-up photo frames',
        description: 'Handmade pop-up photo frames with your photos, names and message, from 4 × 4 to 8 × 8 inch. Birthday and anniversary gifts, delivered across India.',
        intro: 'Send us your favourite photos. We arrange them as a collage, then cut out one picture and raise it in front so the frame has depth. Add a name, a date or a birthday message.',
        image: '/products/white-pop-up-photo-frame.webp',
        imageAlt: 'White pop-up photo frame with a black-and-white collage and a raised colour cut-out of two women in sarees',
        imagePosition: '50% 36%',
        sections: [
            { title: 'Birthday photo frames', text: 'A collage of memories with “Happy Birthday” and the person’s name. Available in black and white frames.' },
            { title: 'Frames for friends', text: 'A group photo cut out in front of pictures from your trips or college days.' },
            { title: 'Anniversary and couple frames', text: 'Photos of the two of you with your names and date.' },
        ],
        occasions: ['Birthday', 'Anniversary', 'Farewell', 'Friendship Day', 'Raksha Bandhan', 'Mother’s Day'],
        faqs: [
            ['Can I use my own photos and text?', 'Yes. Send your photos, names, date and message on WhatsApp. We confirm the design with you before making the frame.'],
            ['Which sizes are available?', 'Pop-up frames come in 4 × 4, 5 × 7, 6 × 8 and 8 × 8 inch.'],
            ['What is a pop-up frame?', 'It is a photo frame where one picture is cut out and raised in front of the background collage, so it looks three-dimensional.'],
            DELIVERY_FAQ('photo frames'),
        ],
    },
    {
        slug: 'wedding-gift-frames',
        categoryId: 'de8b50bb-3d9b-41ab-a341-d88064dea232',
        matchTerms: ['wedding'],
        name: 'Wedding Frames',
        blurb: 'Names, date and photo of the couple',
        title: 'Customized Wedding Frames for Couples',
        heading: 'Customized wedding frames',
        description: 'Handmade wedding frames with the couple’s names, photo and wedding date in Marathi or English. A personal wedding gift, delivered across India.',
        intro: 'A frame made for one couple: their names, wedding date and photo, with a Paithani-style border and mundavalya-style pearl strings. Colour and design can be changed to match the wedding.',
        image: '/products/marathi-wedding-frame.webp',
        imageAlt: 'Wedding frame with the names Saurabh and Dhanashri in Marathi, their photo, wedding date and pearl strings',
        sections: [
            { title: 'Wedding gifts', text: 'A gift for the couple with their names and wedding date.' },
            { title: 'Engagement frames', text: 'Mark a sakharpuda or engagement with both names, the date and a photo.' },
            { title: 'Anniversary frames', text: 'Use a wedding photo and the original date for parents or a spouse.' },
        ],
        occasions: ['Wedding', 'Engagement', 'Anniversary', 'Reception', 'Kelvan', 'First Diwali'],
        faqs: [
            ['Can you add the couple’s names and wedding date?', 'Yes. Send the names, date and photo on WhatsApp, with the exact Marathi or English spelling.'],
            ['What size is the wedding frame?', 'The wedding frame in our collection is 8 × 12 inch. Ask us if you need another size.'],
            ['How early should I order for a wedding?', 'Custom orders usually take 7 to 10 days, so order at least two weeks before the function. Tell us the date and we will confirm if we can make it.'],
            DELIVERY_FAQ('wedding frames'),
        ],
    },
    {
        slug: 'wedding-badges',
        categoryId: '56fe919b-a8a8-44f2-b694-bbf7d219c1c9',
        matchTerms: ['batch', 'badge'],
        name: 'Karwali Badges',
        blurb: 'Peacock feather badges for the family',
        title: 'Karwali Badge (करवली बॅच) for Weddings',
        heading: 'Karwali badges for the whole wedding family',
        description: 'Handmade karwali badges (करवली बॅच) with peacock feather and pearl chain: navari, varmai, navaricha bhau and more, from ₹80. Delivered across India.',
        intro: 'मानाची करवली, मावशीची करवली, वरमाई, नवरीचा भाऊ: a badge for every person with a role in the wedding. Each one has Marathi lettering, a peacock feather and a pearl chain.',
        image: '/products/karwali-wedding-badges.webp',
        imageAlt: 'Six Marathi wedding badges including Manachi Karwali and Varmai, each with a peacock feather and pearl chain',
        imagePosition: '50% 0%',
        sections: [
            { title: 'Karwali badges', text: '“मानाची करवली”, “मावशीची करवली”, or with a name, such as “निसर्गाची करवली”.' },
            { title: 'Badges for the family', text: 'For the bride, the groom’s mother, brothers and other relatives.' },
            { title: 'Palkhi and function badges', text: 'Badges for a palkhi or family function, with your own wording.' },
        ],
        occasions: ['Wedding', 'Haldi', 'Sakharpuda', 'Palkhi', 'Barse', 'Family functions'],
        faqs: [
            ['What is a karwali badge?', 'The karwali is the bride’s or groom’s sister or companion at a Marathi wedding. A karwali badge (also written karwali batch or करवली बॅच) shows her role and is worn during the ceremony.'],
            ['Can I choose the wording?', 'Yes. Send the Marathi text for each badge and how many you need on WhatsApp.'],
            ['Do you take large orders?', 'Yes. Tell us the quantity and the function date, and we will confirm the price and time.'],
            DELIVERY_FAQ('wedding badges'),
        ],
    },
    {
        slug: 'table-top-frames',
        categoryId: '98c4217c-dba9-4737-81df-8af08d7b8871',
        matchTerms: ['table top', 'tabletop'],
        name: 'Table Top Frames',
        blurb: 'Vitthal Mauli and Swami Samarth',
        title: 'Vitthal & Swami Samarth Table Top Frames',
        heading: 'Devotional table top frames',
        description: 'Handmade 4 inch Vitthal Mauli and Shree Swami Samarth table top frames on a small easel, from ₹175. For your desk, devghar or as a return gift.',
        intro: 'Small devotional pieces displayed on an easel. They fit on a work desk, a shelf or near the devghar, and they are an easy size to give as a gift.',
        image: '/products/vitthal-mauli-table-top-frame.webp',
        imageAlt: 'Round orange Vitthal Mauli table top frame on a wooden easel',
        imagePosition: '50% 70%',
        sections: [
            { title: 'Vitthal Mauli', text: 'Vitthal in black on a round orange base, with his name in Marathi.' },
            { title: 'Shree Swami Samarth', text: 'Swami Samarth with the line “अशक्य ही शक्य करतील स्वामी”.' },
            { title: 'For gifting', text: 'Suitable as return gifts for a puja, housewarming or haldi-kunku. Ask for a price on larger quantities.' },
        ],
        occasions: ['Ashadhi Ekadashi', 'Housewarming', 'Puja return gift', 'Haldi-kunku', 'Office desk', 'Diwali'],
        faqs: [
            ['How big are the table top frames?', 'The current designs are 4 inches.'],
            ['Can I order them as return gifts?', 'Yes. Send us the design, quantity and date on WhatsApp and we will confirm the price.'],
            ['Can you make another design?', 'Customization is available. Tell us what you would like and we will let you know if we can make it.'],
            DELIVERY_FAQ('table top frames'),
        ],
    },
    {
        slug: 'saraswati-frames',
        categoryId: '05338b97-f137-42d6-88d5-43e78214642d',
        matchTerms: ['saraswati', 'shlok'],
        name: 'Saraswati & Shlok Frames',
        blurb: 'Prayers in Marathi lettering for your wall',
        title: 'Saraswati & Shlok Wall Frames, Set of 3',
        heading: 'Saraswati and shlok wall frames',
        description: 'Handmade set of 3 wall frames with Saraswati, Ganpati and morning prayer shlokas in Devanagari lettering. 12 × 18 inch, delivered across India.',
        intro: 'Three frames for the hall or study: the traditional Saraswati symbol with “सरस्वती नमस्तुभ्यं”, Ganpati with “वक्रतुंड महाकाय”, and the morning prayer “कराग्रे वसते लक्ष्मी”.',
        image: '/products/saraswati-ganpati-shlok-frame-set.webp',
        imageAlt: 'Three wall frames with Saraswati, Ganpati and morning prayer shlokas in white lettering on red and pink',
        imagePosition: '78% 50%',
        sections: [
            { title: 'Saraswati frame', text: 'The Saraswati symbol that children draw on the first day of study, with her shlok below it.' },
            { title: 'Ganpati frame', text: 'Ganpati with the “वक्रतुंड महाकाय” shlok.' },
            { title: 'Morning prayer frame', text: 'The “कराग्रे वसते लक्ष्मी” prayer that is said on waking.' },
        ],
        occasions: ['Dussehra', 'Vasant Panchami', 'Griha pravesh', 'Children’s study room', 'Ganesh Chaturthi', 'Gudi Padwa'],
        faqs: [
            ['What is included in the set?', 'Three frames, each with a different shlok. The size is 12 × 18 inch.'],
            ['Can I change the colours?', 'Customization is available. Send a photo of your wall on WhatsApp and we can discuss the colours.'],
            ['Can I order a single frame?', 'Ask us on WhatsApp. We will confirm if the design you want can be made on its own, and the price.'],
            DELIVERY_FAQ('shlok frames'),
        ],
    },
    {
        slug: 'customized-magnets',
        categoryId: 'f42f2304-89d3-4c78-964f-71bc779532ae',
        matchTerms: ['magnet'],
        name: 'Fridge Magnets',
        blurb: 'Your city as a railway station sign',
        title: 'Mumbai Local Station Fridge Magnets, Marathi',
        heading: 'Mumbai local station fridge magnets in Marathi',
        description: 'Customized fridge magnets styled as railway station signs, with Dadar, Dombivli, Kalyan or your own town in Marathi, from ₹50. Delivered across India.',
        intro: 'Dadar, Dombivli, Kalyan, Satara, Nashik: your home town in Marathi, in the style of a local railway station sign. Collect the places that matter to you, or order your own town.',
        image: '/products/city-name-fridge-magnets.webp',
        imageAlt: 'Fridge magnets styled as railway station signs with Marathi names such as Dadar, Nashik and Kalyan',
        imagePosition: '50% 35%',
        sections: [
            { title: 'City name magnets', text: 'Station-sign magnets with the name of a town or city in Marathi.' },
            { title: 'Return gifts', text: 'Small and easy to post, for weddings, birthdays and naming ceremonies.' },
            { title: 'Custom magnets', text: 'Want a place that is not in the photo? Send us the name in Marathi or English.' },
        ],
        occasions: ['Return gifts', 'Farewell', 'Moving city', 'Birthday', 'Naming ceremony', 'Office gifts'],
        faqs: [
            ['Can you make a magnet for my town?', 'Yes, customization is available. Send us the name and spelling on WhatsApp.'],
            ['Can I order magnets in bulk for return gifts?', 'Yes. Tell us the quantity and event date, and we will confirm the price and time.'],
            ['Which cities do you have?', 'The photo shows Dadar, Nashik, Kolhapur, Badlapur, Murbad, Diva, Satara, Jalgaon, Dombivli and Kalyan. Others can be made on request.'],
            DELIVERY_FAQ('fridge magnets'),
        ],
    },
];

export const getCategoryPage = (slug: string) => {
    const page = categoryPages.find(p => p.slug === slug);
    if (!page) throw new Error(`Unknown category page: ${slug}`);
    return page;
};
