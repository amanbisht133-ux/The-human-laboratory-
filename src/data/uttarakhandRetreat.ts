// Uttarakhand Retreat (24–29 March 2027), the next Sneh Retreats edition.
// All text is copied from the itinerary PDF. Pricing is not decided yet, so
// nothing here (or on the page) shows a price.

export const UK_PATH = '/retreats/uttarakhand-2027';
export const UK_PDF = '/retreats/Sneh-Retreats-Uttarakhand-Itinerary.pdf';
export const SNEH_INSTAGRAM = 'https://www.instagram.com/snehretreats';

export const UK_WHATSAPP_URL = `https://wa.me/918826762234?text=${encodeURIComponent(
    'Hi, I want to register for the Uttarakhand retreat.'
)}`;

/** Tally form "Sneh Retreats – Uttarakhand Registration", opened in a pop-up on the page. */
export const UK_FORM_URL = 'https://tally.so/r/laR6qX';
export const UK_FORM_EMBED_URL = 'https://tally.so/embed/laR6qX?alignLeft=1';

const I = '/images/sneh/uttarakhand-2027';

/** Two-size photo: src is the phone size, srcSet adds the laptop size. */
export type UkPhoto = { src: string; srcSet: string; alt: string; caption?: string };
const photo = (name: string, alt: string, caption?: string): UkPhoto => ({
    src: `${I}/${name}-800.jpg`,
    srcSet: `${I}/${name}-800.jpg 800w, ${I}/${name}-1600.jpg 1600w`,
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
    ].map(p => ({ ...p, src: `${I}/practice-${p.img}.jpg` })),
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

// What each stop on the illustrated map is, shown in a pop-up when it is tapped.
// Keys are d<day>-<stop>; ukPlaces below groups them by place for the map.
// Timings and inclusions come from the itinerary; the rest only explains what
// each activity or place is.
export type UkStop = { day: string; time: string; title: string; image?: string; what: string; points: string[]; note: string };

export const ukStops: Record<string, UkStop> = {
    'd1-1': {
        day: 'Day 1 · Wed 24 March', time: 'By 1:00 PM', title: 'Arrive and drive to Rishikesh', image: `${I}/cover-800.jpg`,
        what: 'Land at Dehradun airport and we pick you up and drive you to Rishikesh, on the banks of the Ganga. At 2 PM you check in, find a welcome kit in your room, and rest until the evening.',
        points: ['Airport pickup from Dehradun', 'Check in at 2:00 PM, welcome kit in your room', 'Rest from 3:00 PM'],
        note: 'Please arrive in Dehradun by 1 PM on Day 1.',
    },
    'd1-2': {
        day: 'Day 1 · Wed 24 March', time: '4:45 PM', title: 'Welcome circle and chai', image: `${I}/welcome-group-800.jpg`,
        what: 'We sit together over chai, meet each other and the team, and talk about the six days ahead. Then, at 5:30 PM, we walk to the ghat together.',
        points: ['Meet the group you will travel with', 'Hear how the days will flow', 'An easy walk to the ghat at 5:30 PM'],
        note: 'The photo is from our last retreat, Strength & Stillness.',
    },
    'd1-3': {
        day: 'Day 1 · Wed 24 March', time: '6:15 PM', title: 'Ganga Aarti', image: `${I}/day1-aarti-800.jpg`,
        what: 'The Ganga Aarti is an evening ritual of offering to the river. Lamps are raised and circled in time with chants and bells as the light fades over the water.',
        points: ['Held on the ghat at dusk', 'Lamps, chants and bells by the river', 'A calm first evening in Rishikesh'],
        note: 'Dinner tonight is on your own, at 8:30 PM.',
    },
    'd1-4': {
        day: 'Day 1 · Wed 24 March', time: '7:30 PM', title: 'Sound bath', image: `${I}/sound-bath.jpg`,
        what: 'A sound bath is deep relaxation through sound. You lie down comfortably while instruments such as singing bowls are played around you, and the tones help the body let go after a day of travel.',
        points: ['You simply lie down and listen', 'Nothing to learn and nothing to do', 'Many people drift off, and that is completely fine'],
        note: 'Wear something warm and comfortable.',
    },
    'd2-1': {
        day: 'Day 2 · Thu 25 March', time: '6:30 AM', title: 'Sunrise meditation by the Ganga', image: `${I}/practice-breathwork.jpg`,
        what: 'We start the day sitting quietly by the river as the sun comes up, with a guided meditation to settle the mind before an active day.',
        points: ['Guided, so it works for first-timers', 'By the Ganga at sunrise', 'Breakfast and check out at 8:00 AM'],
        note: 'Pack your bag the night before: we check out after breakfast.',
    },
    'd2-2': {
        day: 'Day 2 · Thu 25 March', time: '9:30 AM', title: 'River rafting, Shivpuri stretch', image: `${I}/day2-rafting-800.jpg`,
        what: 'White water on the Ganga, with trained guides. We raft the Shivpuri stretch together as a group, then check in at the riverside camp at 1:30 PM.',
        points: ['Rafting with trained guides', 'Included in the retreat', 'Free time by the river from 2:30 PM'],
        note: 'Bring swimwear and quick-dry clothes for rafting.',
    },
    'd2-3': {
        day: 'Day 2 · Thu 25 March', time: '5:15 PM', title: 'Calisthenics on the beach', image: `${I}/practice-calisthenics.jpg`,
        what: 'Calisthenics is strength training with your own bodyweight. This session is on the river beach at the camp, coached for every level, and flows into breathwork by the river at sunset at 6:15 PM.',
        points: ['Bodyweight strength and skills, for every level', 'Easier and harder versions of every exercise', 'Breathwork by the river at sunset'],
        note: 'Wear workout clothes. No experience needed.',
    },
    'd2-4': {
        day: 'Day 2 · Thu 25 March', time: '7:30 PM', title: 'Dinner, bonfire and music night', image: `${I}/bonfire.jpg`,
        what: 'Dinner at the camp, then we gather around the bonfire. From 8:30 PM it is music night by the river: songs, stories and whoever wants to join in.',
        points: ['Dinner at the camp is included tonight', 'Bonfire by the river', 'Music night from 8:30 PM'],
        note: 'Bring an instrument if you play one.',
    },
    'd3-1': {
        day: 'Day 3 · Fri 26 March', time: '6:30 AM', title: 'Sunrise yoga and meditation', image: `${I}/practice-yoga.jpg`,
        what: 'Sunrise yoga by the river at our camp, followed by meditation. A gentle practice to open the body before the drive up to the hills.',
        points: ['Yoga by the river at sunrise', 'Meditation to close', 'Breakfast at 7:30 AM'],
        note: 'Bring your own yoga mat. We carry a few spares.',
    },
    'd3-2': {
        day: 'Day 3 · Fri 26 March', time: '8:30 AM', title: 'Drive to Mussoorie', image: `${I}/day3-mussoorie-800.jpg`,
        what: 'We drive up from the river into the hills, about 3 hours, to Mussoorie. Check in at 12:30 PM, rest, and at 4:30 PM a stretch and recovery session.',
        points: ['About 3 hours by road, travel included', 'Check in at 12:30 PM', 'Stretch and recovery session at 4:30 PM'],
        note: 'Keep a light jacket handy: Mussoorie mornings are cold.',
    },
    'd3-3': {
        day: 'Day 3 · Fri 26 March', time: '5:30 PM', title: 'Landour walk', image: `${I}/landour.jpg`,
        what: 'An evening walk through Landour, the quiet old town above Mussoorie, past Char Dukan and along its old lanes.',
        points: ['An easy walk at an easy pace', 'Char Dukan and the old lanes', 'Dinner on your own at 7:30 PM'],
        note: 'Wear walking shoes.',
    },
    'd4-1': {
        day: 'Day 4 · Sat 27 March', time: '6:30 AM', title: 'Hike at George Everest', image: `${I}/day4-george-everest-800.jpg`,
        what: 'We leave the hotel at 6 AM for a morning hike at George Everest. At the top, at 7:30 AM, bodyweight calisthenics drills on mats, with the mountains around you. Breakfast at 8:45 AM.',
        points: ['Leave the hotel at 6:00 AM', 'Morning hike', 'Calisthenics drills at the top, on mats'],
        note: 'Wear walking shoes and a light jacket for the cold morning.',
    },
    'd4-2': {
        day: 'Day 4 · Sat 27 March', time: '9:45 AM', title: 'Happy Valley and the Tibetan monastery',
        what: 'After breakfast we visit Happy Valley and its Tibetan monastery, then head back to rest at the hotel at 11:30 AM.',
        points: ['Happy Valley, Mussoorie', 'The Tibetan monastery', 'Rest at the hotel from 11:30 AM'],
        note: 'Lunch today is on your own, at 1:00 PM.',
    },
    'd4-3': {
        day: 'Day 4 · Sat 27 March', time: '3:30 PM', title: 'Gun Hill for sunset',
        what: 'We take the ropeway up to Gun Hill for sunset, then at 6:30 PM an evening walk on Mall Road.',
        points: ['Up by ropeway', 'Sunset at Gun Hill', 'Evening walk on Mall Road at 6:30 PM'],
        note: 'Carry a power bank: you will want photos.',
    },
    'd5-1': {
        day: 'Day 5 · Sun 28 March', time: '6:30 AM', title: 'Jal neti', image: `${I}/practice-jal-neti.jpg`,
        what: 'Jal neti is a gentle nose cleanse with warm salt water, a traditional yogic practice guided step by step.',
        points: ['Warm salt water, poured gently through the nose', 'Guided step by step', 'Breakfast and check out at 8:00 AM'],
        note: 'Jal neti is done only with clean, boiled and cooled water. It is skipped if you have a blocked nose, ear infection or recent nose surgery.',
    },
    'd5-2': {
        day: 'Day 5 · Sun 28 March', time: '11:00 AM', title: "Robber's Cave", image: `${I}/day5-robbers-cave-800.jpg`,
        what: "We drive down from Mussoorie with a stop at Maggi Point, then visit Robber's Cave in Dehradun. At 2 PM we check in at the Dehradun stay and relax.",
        points: ['Drive down from 9:00 AM', 'A stop at Maggi Point', "Robber's Cave at 11:00 AM"],
        note: 'Lunch is on your own, at 12:30 PM.',
    },
    'd5-3': {
        day: 'Day 5 · Sun 28 March', time: '6:00 PM', title: 'Cacao ceremony', image: `${I}/practice-cacao.jpg`,
        what: 'A warm cup of cacao to open the heart. We sit together, slow down and share, as a soft start to the last evening.',
        points: ['A warm cup of cacao', 'Sitting together as a group', 'Leads into ecstatic dance at 7:00 PM'],
        note: 'Come as you are.',
    },
    'd5-4': {
        day: 'Day 5 · Sun 28 March', time: '7:00 PM', title: 'Ecstatic dance', image: `${I}/practice-ecstatic-dance.jpg`,
        what: 'Free movement to music. No steps, no rules, and nobody watching: you move however the music moves you.',
        points: ['No dance experience needed', 'No choreography', 'Dinner on your own at 8:30 PM'],
        note: 'Wear something you can move freely in.',
    },
    'd6-1': {
        day: 'Day 6 · Mon 29 March', time: '7:00 AM', title: 'Calisthenics skills workshop',
        what: 'A calisthenics skills workshop at a partner gym in Dehradun: bodyweight strength and skills, for every level. Breakfast at 8:45 AM.',
        points: ['At a partner gym', 'Skills for every level', 'Breakfast at 8:45 AM'],
        note: 'Wear workout clothes.',
    },
    'd6-2': {
        day: 'Day 6 · Mon 29 March', time: '9:30 AM', title: 'Closing circle',
        what: 'We sit together one last time and share what we are taking home from the six days. Check out at 11:00 AM.',
        points: ['The whole group together', 'Time to share and say goodbye', 'Check out at 11:00 AM'],
        note: 'Pack before breakfast so the morning stays slow.',
    },
    'd6-3': {
        day: 'Day 6 · Mon 29 March', time: '11:30 AM', title: 'Forest Research Institute, Dehradun',
        what: 'A last visit before the airport: the Forest Research Institute in Dehradun.',
        points: ['In Dehradun', 'On the way out', 'Airport drop at 1:30 PM'],
        note: 'Travel is included.',
    },
    'd6-4': {
        day: 'Day 6 · Mon 29 March', time: '1:30 PM', title: 'Airport drop',
        what: 'We drop you at Dehradun airport. Until next time.',
        points: ['Airport drop included', 'Dehradun airport', 'Until next time'],
        note: 'Please book flights after 4 PM.',
    },
};

/* ---------- The one-screen map ---------- */
/** x and y are positions on the 390 x 430 map in UttarakhandMap.tsx. */
export const ukPlaces: { name: string; days: string; nights: string; intro: string; image: string; thumb: string; x: number; y: number; label: 'right' | 'below'; stops: string[] }[] = [
    {
        name: 'Rishikesh', days: 'Day 1', nights: '1 night at a resort', x: 236, y: 350, label: 'right',
        intro: 'We arrive by the Ganga, settle in and meet each other.',
        image: `${I}/day1-aarti-800.jpg`, thumb: `${I}/map/aarti.jpg`,
        stops: ['d1-1', 'd1-2', 'd1-3', 'd1-4', 'd2-1'],
    },
    {
        name: 'Riverside camp', days: 'Day 2, Shivpuri side', nights: '1 night camping', x: 300, y: 186, label: 'below',
        intro: 'We raft down the Ganga and sleep at a camp by the river.',
        image: `${I}/day2-rafting-800.jpg`, thumb: `${I}/map/rafting.jpg`,
        stops: ['d2-2', 'd2-3', 'd2-4', 'd3-1'],
    },
    {
        name: 'Mussoorie', days: 'Day 3 and 4', nights: '2 nights at a hotel', x: 84, y: 84, label: 'right',
        intro: 'We drive up to the hills for slow walks, a morning hike and sunset.',
        image: `${I}/day3-mussoorie-800.jpg`, thumb: `${I}/map/mussoorie.jpg`,
        stops: ['d3-2', 'd3-3', 'd4-1', 'd4-2', 'd4-3', 'd5-1'],
    },
    {
        name: 'Dehradun', days: 'Day 5 and 6', nights: '1 night', x: 84, y: 222, label: 'below',
        intro: 'We come back down for a cave walk, cacao, dance and goodbyes.',
        image: `${I}/day5-robbers-cave-800.jpg`, thumb: `${I}/map/cave.jpg`,
        stops: ['d5-2', 'd5-3', 'd5-4', 'd6-1', 'd6-2', 'd6-3', 'd6-4'],
    },
];

/* ---------- Price and instalments ---------- */
export const ukPricing = {
    price: 55000,
    earlyBird: 52000,
    earlyBirdSeats: 8,
    lastInstalment: '15 March 2027',
    // Suggested dates; guests can start whenever they like, last one by 15 March.
    plans: {
        4: ['31 Dec', '31 Jan', '28 Feb', '15 Mar'],
        5: ['31 Dec', '20 Jan', '10 Feb', '28 Feb', '15 Mar'],
    } as Record<4 | 5, string[]>,
};
