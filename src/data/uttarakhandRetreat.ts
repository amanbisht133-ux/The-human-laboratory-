// Uttarakhand Retreat (24–29 March 2027), the next Sneh Retreats edition.
// All text is copied from the itinerary PDF. Pricing is not decided yet, so
// nothing here (or on the page) shows a price.

export const UK_PATH = '/retreats/uttarakhand-2027';
export const UK_PDF = '/retreats/Sneh-Retreats-Uttarakhand-Itinerary.pdf';
export const SNEH_INSTAGRAM = 'https://www.instagram.com/snehretreats';

export const UK_WHATSAPP_URL = `https://wa.me/918826762234?text=${encodeURIComponent(
    "Hi! I'd like to know more about the Sneh Retreats Uttarakhand Retreat, 24–29 March 2027."
)}`;

const I = '/images/sneh/uttarakhand-2027';

/** Two-size photo: src is the phone size, srcSet adds the laptop size. */
export type UkPhoto = { src: string; srcSet: string; alt: string; caption?: string };
const photo = (name: string, alt: string, caption?: string): UkPhoto => ({
    src: `${I}/${name}-800.webp`,
    srcSet: `${I}/${name}-800.webp 800w, ${I}/${name}-1600.webp 1600w`,
    alt,
    caption,
});

const LAST_RETREAT = 'From our last retreat, Strength & Stillness';

export const ukRetreat = {
    name: 'Uttarakhand Retreat',
    places: 'Rishikesh · Mussoorie · Dehradun',
    dates: '24 to 29 March 2027',
    length: '6 days, 5 nights',
    cover: photo('cover', 'A raft on the green Ganga below a suspension bridge in Rishikesh'),
    welcome: {
        title: 'Welcome to the mountains',
        lines: [
            'For six days, we trade screens for the Ganga, early sunrises and Himalayan air.',
            'Each day brings yoga, calisthenics, breathwork and time by the river.',
            'You will move, rest and share it all with a group of like-minded people.',
            'Come as you are. Leave lighter.',
        ],
        signature: 'Team Sneh Retreats',
        photo: photo('welcome-group', 'The Strength & Stillness retreat group together', LAST_RETREAT),
    },
    route: [
        { place: 'Dehradun airport', when: 'Day 1' },
        { place: 'Rishikesh', when: 'Day 1' },
        { place: 'Riverside camp', when: 'Day 2' },
        { place: 'Mussoorie', when: 'Day 3 and 4' },
        { place: 'Dehradun', when: 'Day 5 and 6' },
    ],
    glance: [
        'Arrive, Ganga Aarti and sound bath',
        'Rafting and riverside camp',
        'Up to Mussoorie and Landour',
        'George Everest, Happy Valley and Gun Hill',
        "Robber's Cave, cacao and dance",
        'Skills workshop, closing circle and home',
    ],
    days: [
        {
            label: 'Day 1 · Wed 24 March',
            title: 'Arrive by the Ganga',
            photo: photo('day1-aarti', 'Ganga Aarti with fire lamps on the ghat at night'),
            schedule: [
                ['By 1:00 PM', 'Arrive at Dehradun airport, pickup to Rishikesh'],
                ['2:00 PM', 'Check in and settle in, welcome kit in your room'],
                ['3:00 PM', 'Rest'],
                ['4:45 PM', 'Welcome circle and chai'],
                ['5:30 PM', 'Walk to the ghat'],
                ['6:15 PM', 'Ganga Aarti'],
                ['7:30 PM', 'Sound bath'],
                ['8:30 PM', 'Dinner on your own'],
            ],
        },
        {
            label: 'Day 2 · Thu 25 March',
            title: 'River, Fire and Sound',
            photo: photo('day2-rafting', 'A raft crashing through white water on the Ganga'),
            schedule: [
                ['6:30 AM', 'Sunrise meditation by the Ganga'],
                ['8:00 AM', 'Breakfast and check out'],
                ['9:30 AM', 'River rafting, Shivpuri stretch'],
                ['1:30 PM', 'Check in at the riverside camp'],
                ['2:30 PM', 'Free time by the river'],
                ['5:15 PM', 'Calisthenics on the beach'],
                ['6:15 PM', 'Breathwork by the river at sunset'],
                ['7:30 PM', 'Dinner at the camp and bonfire'],
                ['8:30 PM', 'Music night by the river'],
            ],
        },
        {
            label: 'Day 3 · Fri 26 March',
            title: 'Up to the Hills',
            photo: photo('day3-mussoorie', 'Blue Himalayan ridges at dusk above Mussoorie'),
            schedule: [
                ['6:30 AM', 'Sunrise yoga and meditation by the river'],
                ['7:30 AM', 'Breakfast'],
                ['8:30 AM', 'Drive to Mussoorie (about 3 hours)'],
                ['12:30 PM', 'Check in and settle in'],
                ['2:00 PM', 'Rest'],
                ['4:30 PM', 'Stretch and recovery session'],
                ['5:30 PM', 'Landour walk: Char Dukan and old lanes'],
                ['7:30 PM', 'Dinner on your own'],
            ],
        },
        {
            label: 'Day 4 · Sat 27 March',
            title: 'Mountain Day',
            photo: photo('day4-george-everest', 'Prayer flags on the George Everest ridge under a big sky'),
            schedule: [
                ['6:00 AM', 'Leave the hotel for George Everest'],
                ['6:30 AM', 'Morning hike at George Everest'],
                ['7:30 AM', 'Bodyweight calisthenics drills at the top, on mats'],
                ['8:45 AM', 'Breakfast'],
                ['9:45 AM', 'Happy Valley and the Tibetan monastery'],
                ['11:30 AM', 'Rest at the hotel'],
                ['1:00 PM', 'Lunch on your own'],
                ['3:30 PM', 'Head to Gun Hill for sunset, by ropeway'],
                ['6:30 PM', 'Evening walk on Mall Road'],
            ],
        },
        {
            label: 'Day 5 · Sun 28 March',
            title: 'Down to Dehradun',
            photo: photo('day5-robbers-cave', "Sunlight on the stream inside Robber's Cave"),
            schedule: [
                ['6:30 AM', 'Jal neti'],
                ['8:00 AM', 'Breakfast and check out'],
                ['9:00 AM', 'Drive down, with a stop at Maggi Point'],
                ['11:00 AM', "Robber's Cave"],
                ['12:30 PM', 'Lunch on your own'],
                ['2:00 PM', 'Check in at the Dehradun stay and relax'],
                ['6:00 PM', 'Cacao ceremony'],
                ['7:00 PM', 'Ecstatic dance'],
                ['8:30 PM', 'Dinner on your own'],
            ],
        },
        {
            label: 'Day 6 · Mon 29 March',
            title: 'Until Next Time',
            photo: photo('day6-dehradun', 'The lights of Dehradun valley at night'),
            schedule: [
                ['7:00 AM', 'Calisthenics skills workshop at a partner gym'],
                ['8:45 AM', 'Breakfast'],
                ['9:30 AM', 'Closing circle'],
                ['11:00 AM', 'Check out'],
                ['11:30 AM', 'Forest Research Institute, Dehradun'],
                ['1:30 PM', 'Airport drop (please book flights after 4 PM)'],
            ],
        },
    ],
    practice: [
        { title: 'Yoga', text: 'Sunrise yoga by the river at our camp.', img: 'yoga' },
        { title: 'Calisthenics', text: 'Bodyweight strength and skills, for every level.', img: 'calisthenics' },
        { title: 'Jal neti', text: 'A gentle nose cleanse with warm salt water.', img: 'jal-neti' },
        { title: 'Breathwork and meditation', text: 'Slow down, breathe and reset.', img: 'breathwork' },
        { title: 'Cacao ceremony', text: 'A warm cup of cacao to open the heart.', img: 'cacao' },
        { title: 'Ecstatic dance', text: 'Free movement to music. No steps, no rules.', img: 'ecstatic-dance' },
        { title: 'Sound healing', text: 'A sound bath on the first evening.', img: 'sound-healing' },
        { title: 'River rafting', text: 'White water on the Ganga, with trained guides.', img: 'rafting' },
        { title: 'Bonfire nights', text: 'Music and stories by the fire.', img: 'bonfire-nights' },
    ].map(p => ({ ...p, src: `${I}/practice-${p.img}.webp` })),
    practiceNote: 'Yoga, calisthenics, jal neti and breathwork photos are from our last retreat, Strength & Stillness.',
    included: [
        '5 nights stay: Rishikesh resort, riverside camp, Mussoorie hotel and Dehradun stay',
        'Breakfast every day',
        'Dinner at the riverside camp on Day 2',
        'River rafting',
        'Daily yoga',
        'Calisthenics sessions',
        'Jal neti, breathwork and meditation',
        "Maggi Point and Robber's Cave visits",
        'Cacao ceremony',
        'Ecstatic dance',
        'Sound healing',
        'Bonfire',
        'All local travel',
        'Welcome kit',
        'Airport pickup and drop',
    ],
    notIncluded: [
        'Flights',
        'Lunch and dinner, except the camp dinner on Day 2',
        'Personal shopping',
        'Anything not listed',
    ],
    pack: [
        'Workout clothes',
        'Swimwear and quick-dry clothes for rafting',
        'A light jacket (Mussoorie mornings are cold)',
        'Walking shoes and sandals',
        'Your own yoga mat (we carry a few spares)',
        'Water bottle',
        'Sunscreen and a cap',
        'Power bank',
        'Personal medicines',
        'ID card',
    ],
    goodToKnow: [
        'Arrive in Dehradun by 1 PM on Day 1.',
        'Jal neti is done only with clean, boiled and cooled water. It is skipped if you have a blocked nose, ear infection or recent nose surgery.',
        'Tell us about any injuries or food needs before the trip.',
    ],
    closingPhoto: photo('closing-road', 'Headlight trails on the winding mountain road at night'),
};
