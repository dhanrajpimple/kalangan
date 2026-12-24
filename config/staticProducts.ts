import type { Product } from '@/services/supabaseServer';

const POP_UP = 'f0987d80-7727-4b2f-8518-bf75188689f3';
const SARASWATI = '05338b97-f137-42d6-88d5-43e78214642d';
const BADGES = '56fe919b-a8a8-44f2-b694-bbf7d219c1c9';
const TABLE_TOP = '98c4217c-dba9-4737-81df-8af08d7b8871';

const base = { show_description: true, best_seller: true, in_stock: true } as const;

/** Products kept in code; everything else comes from Supabase. IDs are part of live URLs: do not change them. */
export const staticProducts: Product[] = [
    {
        ...base, id: 'static-pop-up-frame-1', name: 'Black Pop-Up Photo Frame', price: 550, category_id: POP_UP,
        description: 'Size - 8 by 8 inch\nA collage of your photos with one cut-out picture raised in front\nCustomization Available',
        image_url: '/products/black-pop-up-photo-frame.webp',
        image_alt: 'Black 8 by 8 inch pop-up photo frame with a photo collage and a raised cut-out portrait',
    },
    {
        ...base, id: 'static-pop-up-frame-3', name: 'White Pop-Up Photo Frame', price: 450, category_id: POP_UP,
        description: 'Size - 5 by 7 inch\nBlack-and-white collage with a colour cut-out photo in front\nCustomization Available',
        image_url: '/products/white-pop-up-photo-frame.webp', image_position: '50% 36%',
        image_alt: 'White 5 by 7 inch pop-up frame with a black-and-white collage and a colour cut-out of two women in sarees',
    },
    {
        ...base, id: 'static-pop-up-frame-2', name: 'Black Birthday Pop-Up Frame', price: 550, category_id: POP_UP,
        description: 'Size - 8 by 8 inch\nPhoto collage with a raised cut-out picture and a Happy Birthday message\nCustomization Available',
        image_url: '/products/birthday-pop-up-photo-frame-black.webp', image_position: '50% 45%',
        image_alt: 'Black birthday pop-up photo frame with a photo collage and Happy Birthday lettering',
    },
    {
        ...base, id: 'static-pop-up-frame-4', name: 'Mini Pop-Up Photo Frame', price: 250, category_id: POP_UP,
        description: 'Size - 4 by 4 inch\nA small photo collage frame for a desk or shelf\nCustomization Available',
        image_url: '/products/mini-pop-up-photo-frame.webp', image_position: '50% 42%',
        image_alt: 'Mini 4 by 4 inch black pop-up photo frame with a collage of family photos',
    },
    {
        ...base, id: 'static-pop-up-frame-5', name: 'White Birthday Pop-Up Frame', price: 550, category_id: POP_UP,
        description: 'Size - 8 by 8 inch\nBlack-and-white collage, colour cut-out photo and a birthday message with the name\nCustomization Available',
        image_url: '/products/birthday-pop-up-photo-frame-white.webp',
        image_alt: 'White birthday pop-up photo frame with a cut-out portrait and a personalised birthday message',
    },
    {
        ...base, id: 'static-pop-up-frame-6', name: 'Friends Group Pop-Up Frame', price: 550, category_id: POP_UP,
        description: 'Size - 6 by 8 inch\nA group photo cut out and raised in front of your trip photos\nCustomization Available',
        image_url: '/products/friends-group-photo-frame.webp', image_position: '50% 42%',
        image_alt: 'White 6 by 8 inch pop-up frame with a cut-out group photo of friends',
    },
    {
        ...base, id: 'static-wedding-frame-7', name: 'Saraswati Ganpati Shlok Frame Set', price: 2999, category_id: SARASWATI,
        description: 'Size - 12 by 18 inch\nThree wall frames with the Saraswati, Ganpati and morning prayer shlokas\nCustomization Available',
        image_url: '/products/saraswati-ganpati-shlok-frame-set.webp', image_position: '78% 50%',
        image_alt: 'Set of three wall frames with Saraswati and Ganpati shlokas in Marathi lettering',
    },
    {
        ...base, id: 'static-batches-8', name: 'Karwali Wedding Badges', price: 80, category_id: BADGES,
        description: 'Name badges for the karwali, bride, groom’s mother, brothers and family\nDecorated with a peacock feather and a pearl chain\nCustomization Available',
        image_url: '/products/karwali-wedding-badges.webp', image_fit: 'contain',
        image_alt: 'Marathi karwali, navari and varmai wedding badges with peacock feathers and pearl chains',
    },
    {
        ...base, id: 'static-batches-9', name: 'Palkhi and Special Occasion Badges', price: 80, category_id: BADGES,
        description: 'Badges with your Marathi wording for a palkhi, festival or family function\nDecorated with a peacock feather and a pearl chain\nCustomization Available',
        image_url: '/products/palkhi-badges.webp', image_fit: 'contain',
        image_alt: 'Marathi palkhi badges with gold lettering, peacock feathers and pearl chains',
    },
    {
        ...base, id: 'static-table-top-10', name: 'Vitthal Mauli Table Top Frame', price: 250, category_id: TABLE_TOP,
        description: 'Size - 4 inch\nRound Vitthal design displayed on a small easel\nCustomization Available',
        image_url: '/products/vitthal-mauli-table-top-frame.webp', image_position: '50% 70%',
        image_alt: 'Round orange Vitthal Mauli table top frame on a small wooden easel',
    },
    {
        ...base, id: 'static-table-top-11', name: 'Shree Swami Samarth Table Top Frame', price: 175, category_id: TABLE_TOP,
        description: 'Size - 4 inch\nSwami Samarth design with the line “अशक्य ही शक्य करतील स्वामी”, displayed on a small easel\nCustomization Available',
        image_url: '/products/swami-samarth-table-top-frame.webp', image_position: '50% 60%',
        image_alt: 'Red Shree Swami Samarth table top frame with Marathi lettering on a small easel',
    },
];
