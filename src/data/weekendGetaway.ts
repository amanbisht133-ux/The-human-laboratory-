import { whatsappUrl } from './business';

// The next weekend getaway shown on /sneh-retreats#weekend-getaways.
// Never name the property or show the price here.
export const WEEKEND_GETAWAY_ID = 'weekend-getaways';

export const weekendGetaway = {
    name: 'New Year Getaway',
    dates: '2–3 January 2027',
    place: 'A private pool farmhouse near Hyderabad',
    activities: ['Dance night', 'Jamming', 'Mafia night', 'Board games', 'Pool time'],
    photo: {
        src: '/images/sneh/weekend-getaways/farmhouse.webp',
        alt: 'Farmhouse with a lit swimming pool and a palm tree in the evening',
        width: 1312,
        height: 982,
    },
};

export const WEEKEND_GETAWAY_REGISTER_URL = whatsappUrl(
    `Hi! I want to register for the ${weekendGetaway.name} on ${weekendGetaway.dates}.`,
);
