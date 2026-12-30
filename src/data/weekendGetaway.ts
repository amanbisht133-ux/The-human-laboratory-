import { whatsappUrl } from './business';

// The next weekend getaway shown on /sneh-retreats#weekend-getaways.
// Never name the property or show the price here.
export const WEEKEND_GETAWAY_ID = 'weekend-getaways';

export const weekendGetaway = {
    name: 'New Year Getaway',
    dates: '2–3 January 2027',
    place: 'A private pool farmhouse near Hyderabad',
    activities: ['Dance night', 'Jamming', 'Mafia night', 'Board games', 'Pool time'],
    photos: [
        { src: '/images/sneh/weekend-getaways/pool.webp', alt: 'Farmhouse in the evening with a lit pool and a tall palm tree' },
        { src: '/images/sneh/weekend-getaways/courtyard.webp', alt: 'Open courtyard with the pool and warm wall lights' },
        { src: '/images/sneh/weekend-getaways/lounge.webp', alt: 'Living room with a long cream sofa and a rug' },
    ],
};

export const WEEKEND_GETAWAY_REGISTER_URL = whatsappUrl(
    `Hi! I want to register for the ${weekendGetaway.name} on ${weekendGetaway.dates}.`,
);
