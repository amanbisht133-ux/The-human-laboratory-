// SEO registry: one entry per indexable page. Used by the pages (usePageMeta),
// the build-time prerender (head tags, JSON-LD) and the generated sitemap.
import { SITE_URL, business, openingHoursSpecification } from '../data/business';
import { homeFaqs, kidsFaqs, personalTrainingFaqs, yogFaqs, type Faq } from '../data/faqs';
import { blogPosts } from '../data/blog';
import { PRICING_TIERS, WEEKEND_ONE_HOUR_MONTHLY, YOG_LAB } from '../data/programs';
import { founder } from '../data/founder';

export type PageMeta = {
    path: string;
    /** Short name used in breadcrumbs and navigation. */
    name: string;
    title: string;
    description: string;
    h1: string;
    /** Absolute or root-relative social preview image. */
    image: string;
    lastmod: string;
    noindex?: boolean;
    schemas: object[];
};

const abs = (path: string) => (path.startsWith('http') ? path : `${SITE_URL}${path}`);

const FOUNDER_ID = `${SITE_URL}/about#aman-bisht`;
const BUSINESS_ID = `${SITE_URL}/#business`;

/** Points at the academy; name, url and logo are repeated so it also reads on pages without the full block. */
const businessRef = {
    '@type': 'HealthClub',
    '@id': BUSINESS_ID,
    name: business.name,
    url: `${SITE_URL}/`,
    logo: { '@type': 'ImageObject', url: business.logo },
};

/** Aman Bisht, founder of both academies and the Hyderabad Calisthenics community. */
const founderSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': FOUNDER_ID,
    name: business.founder.name,
    jobTitle: 'Calisthenics athlete, coach and founder',
    description: founder.summary,
    url: abs(founder.path),
    mainEntityOfPage: abs(founder.path),
    image: abs('/images/goa/aman.jpg'),
    nationality: { '@type': 'Country', name: 'India' },
    homeLocation: { '@type': 'City', name: 'Hyderabad' },
    knowsAbout: ['Calisthenics', 'Street workout', 'Freestyle calisthenics', 'Bodyweight strength training', 'Calisthenics coaching'],
    award: founder.awards,
    // The same person's profile on the sister academy's site
    sameAs: [founder.instagram, founder.linkedin, 'https://www.indiancalisthenicsschool.com/aman-bisht'],
    worksFor: [
        { '@id': BUSINESS_ID },
        { '@type': 'SportsActivityLocation', name: 'Indian Calisthenics School', url: 'https://www.indiancalisthenicsschool.com/' },
    ],
    memberOf: {
        '@type': 'Organization',
        name: founder.community.name,
        description: 'The first calisthenics community in Hyderabad, founded by Aman Bisht.',
        founder: { '@id': FOUNDER_ID },
        sameAs: [founder.community.instagram],
    },
    subjectOf: { '@type': 'Article', headline: '#NewsBytesExclusive: Three-time national winner sells food to fund upcoming championship', url: founder.press[1].url, publisher: { '@type': 'Organization', name: 'NewsBytes' } },
};

/** The founder page is a profile of one person; this tells Google who the page is about. */
const founderProfileSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    dateCreated: '2026-11-10T00:00:00+05:30',
    dateModified: '2027-01-01T00:00:00+05:30',
    mainEntity: founderSchema,
};

/** "₹7,777" → "7777" for schema.org prices. */
const inr = (price: string) => price.replace(/[^\d]/g, '');

const monthlyOffer = (name: string, price: string) => ({
    '@type': 'Offer',
    name,
    price: inr(price),
    priceCurrency: 'INR',
    priceSpecification: { '@type': 'UnitPriceSpecification', price: inr(price), priceCurrency: 'INR', unitText: 'month' },
});

function serviceSchema(opts: { id: string; name: string; serviceType: string; description: string; path: string; offers?: object[]; hoursAvailable?: object[] }) {
    return {
        '@context': 'https://schema.org',
        '@type': 'Service',
        '@id': abs(`${opts.path}#${opts.id}`),
        name: opts.name,
        serviceType: opts.serviceType,
        description: opts.description,
        url: abs(opts.path),
        provider: businessRef,
        areaServed: { '@type': 'City', name: 'Hyderabad' },
        ...(opts.offers ? { offers: opts.offers } : {}),
        ...(opts.hoursAvailable ? { hoursAvailable: opts.hoursAvailable } : {}),
    };
}

const groupClassesService = serviceSchema({
    id: 'group-classes',
    name: 'Calisthenics group classes for adults',
    serviceType: 'Group calisthenics classes',
    description: 'Coached calisthenics batches for adults of all levels in Kondapur, Hyderabad: weekday morning and evening batches, plus weekend batches.',
    path: '/',
    offers: [
        monthlyOffer('Weekday batch (Mon–Fri), monthly', PRICING_TIERS['Weekday Batch']['1 Month']),
        monthlyOffer('Weekend batch, 1.5-hour slot, monthly', PRICING_TIERS['Weekend']['1 Month']),
        monthlyOffer('Weekend batch, 1-hour slot, monthly', WEEKEND_ONE_HOUR_MONTHLY),
    ],
});

const personalCoachingService = serviceSchema({
    id: 'personal-coaching',
    name: 'Calisthenics personal coaching',
    serviceType: 'Personal training',
    description: '1-on-1 calisthenics coaching in Kondapur, Hyderabad, available 24/7 by appointment and planned around your goals, level and schedule. Fees are shared after a consultation.',
    path: '/personal-training',
    hoursAvailable: [{
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(d => `https://schema.org/${d}`),
        opens: '00:00',
        closes: '23:59',
    }],
});

const kidsService = serviceSchema({
    id: 'kids-program',
    name: 'Kids calisthenics, gymnastics & parkour classes',
    serviceType: 'Kids fitness classes',
    description: 'Weekday and weekend calisthenics, gymnastics and parkour classes for kids aged 3+ in Kondapur, Hyderabad, in three levels.',
    path: '/kids-calisthenics',
    offers: [monthlyOffer('Kids batch, monthly', PRICING_TIERS['Kids Batch']['1 Month'])],
});

const yogaServices = YOG_LAB.programs.map(program =>
    serviceSchema({
        id: program.name.toLowerCase().replace(/\s+/g, '-'),
        name: `${program.name} (${program.tag.toLowerCase()})`,
        serviceType: program.tag === 'Group class' ? 'Group yoga classes' : 'Personal yoga training',
        description: `${program.summary} ${program.frequency}, at The Yog Lab, Kondapur.`,
        path: '/yog-lab',
        offers: [monthlyOffer(`${program.name}, monthly`, program.price)],
    }),
);

const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: business.name,
    alternateName: 'Calisthenics Lab',
    url: `${SITE_URL}/`,
    inLanguage: 'en-IN',
    publisher: { '@id': BUSINESS_ID },
};

export const localBusinessSchema = {
    '@context': 'https://schema.org',
    // HealthClub is a LocalBusiness (and an Organization), so this one block
    // carries both the local-business and the organization details.
    '@type': 'HealthClub',
    '@id': BUSINESS_ID,
    name: business.name,
    description: 'Calisthenics academy in Kondapur, Hyderabad: adult group batches, personal coaching, a kids calisthenics, gymnastics & parkour program and yoga at The Yog Lab.',
    url: `${SITE_URL}/`,
    logo: business.logo,
    image: business.image,
    telephone: business.phoneE164,
    email: business.email,
    address: { '@type': 'PostalAddress', ...business.address },
    geo: { '@type': 'GeoCoordinates', ...business.geo },
    hasMap: business.googleBusinessProfile,
    openingHoursSpecification,
    areaServed: ['Kondapur', 'Gachibowli', 'HITEC City', 'Madhapur', 'Hyderabad'].map(name => ({ '@type': 'Place', name })),
    founder: { '@id': FOUNDER_ID },
    priceRange: '₹4,444–₹11,111 per month',
    currenciesAccepted: 'INR',
    sameAs: [business.instagram, business.googleBusinessProfile],
    makesOffer: [groupClassesService, personalCoachingService, kidsService, ...yogaServices].map(service => ({
        '@type': 'Offer',
        itemOffered: { '@id': service['@id'] },
    })),
};

function faqSchema(faqs: Faq[]) {
    return {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    };
}

function breadcrumbSchema(trail: { name: string; path: string }[]) {
    return {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [{ name: 'Home', path: '/' }, ...trail].map((item, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: item.name,
            item: abs(item.path === '/' ? '/' : item.path),
        })),
    };
}

const goaEventSchema = {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: 'Strength & Stillness: a four-day wellness retreat by the sea',
    description: 'Calisthenics, yoga, breathwork, sound healing, an Arambol jungle trek, water sports and a beachfront stay in North Goa, led by Calisthenics Lab India.',
    startDate: '2026-12-10',
    endDate: '2026-12-13',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    eventStatus: 'https://schema.org/EventScheduled',
    image: abs('/images/goa/cover.jpg'),
    url: abs('/goa-retreat'),
    location: {
        '@type': 'Place',
        name: 'Beachfront resort, North Goa',
        address: { '@type': 'PostalAddress', addressRegion: 'Goa', addressCountry: 'IN' },
    },
    organizer: businessRef,
};

const uttarakhandEventSchema = {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: 'Uttarakhand Retreat by Sneh Retreats',
    description: 'Six days of yoga, calisthenics, breathwork, river rafting and Himalayan air across Rishikesh, Mussoorie and Dehradun.',
    startDate: '2027-03-24',
    endDate: '2027-03-29',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    eventStatus: 'https://schema.org/EventScheduled',
    image: abs('/images/sneh/uttarakhand-2027/og.jpg'),
    url: abs('/retreats/uttarakhand-2027'),
    location: [
        { '@type': 'Place', name: 'Rishikesh', address: { '@type': 'PostalAddress', addressLocality: 'Rishikesh', addressRegion: 'Uttarakhand', addressCountry: 'IN' } },
        { '@type': 'Place', name: 'Mussoorie', address: { '@type': 'PostalAddress', addressLocality: 'Mussoorie', addressRegion: 'Uttarakhand', addressCountry: 'IN' } },
        { '@type': 'Place', name: 'Dehradun', address: { '@type': 'PostalAddress', addressLocality: 'Dehradun', addressRegion: 'Uttarakhand', addressCountry: 'IN' } },
    ],
    organizer: { '@type': 'Organization', name: 'Sneh Retreats by Calisthenics Lab India', url: abs('/sneh-retreats') },
    offers: [
        { '@type': 'Offer', name: 'Early bird (first 8 bookings)', price: 52000, priceCurrency: 'INR', availability: 'https://schema.org/LimitedAvailability', url: abs('/retreats/uttarakhand-2027') },
        { '@type': 'Offer', name: 'Regular', price: 55000, priceCurrency: 'INR', availability: 'https://schema.org/InStock', url: abs('/retreats/uttarakhand-2027') },
    ],
};

const UPDATED = '2026-11-24';
/** Kids batch timings changed on the home, kids and contact pages. */
const KIDS_TIMINGS_UPDATED = '2026-12-28';

const corePages: PageMeta[] = [
    {
        path: '/',
        name: 'Home',
        title: 'Calisthenics in Hyderabad | Calisthenics Lab India, Kondapur',
        description: 'Calisthenics academy in Kondapur, Hyderabad, near HITEC City & Gachibowli. Group batches for all levels, personal coaching, kids classes and yoga.',
        h1: 'Calisthenics Academy in Kondapur, Hyderabad',
        image: '/images/cali_hero_bg.jpg',
        lastmod: KIDS_TIMINGS_UPDATED,
        schemas: [localBusinessSchema, websiteSchema, groupClassesService, faqSchema(homeFaqs)],
    },
    {
        path: '/kids-calisthenics',
        name: 'Kids Calisthenics',
        title: 'The Mighty Tribe: Kids Calisthenics in Kondapur, Hyderabad',
        description: 'Kids workout & fitness classes in Kondapur, Hyderabad: The Mighty Tribe teaches calisthenics, gymnastics & parkour to children aged 3+, in three levels.',
        h1: 'The Mighty Tribe',
        image: '/images/tmt-handstand-coaching.jpg',
        lastmod: KIDS_TIMINGS_UPDATED,
        schemas: [kidsService, faqSchema(kidsFaqs), breadcrumbSchema([{ name: 'Kids Calisthenics', path: '/kids-calisthenics' }])],
    },
    {
        path: '/personal-training',
        name: 'Personal Training',
        title: 'Personal Calisthenics Training in Kondapur, Hyderabad',
        description: 'One-on-one calisthenics coaching in Kondapur, Hyderabad, available 24/7 by appointment. Pull-ups, handstands, muscle-ups and levers. Book on WhatsApp.',
        h1: 'Personal Calisthenics Coaching in Hyderabad',
        image: '/images/goa/handstand.jpg',
        lastmod: UPDATED,
        schemas: [personalCoachingService, faqSchema(personalTrainingFaqs), breadcrumbSchema([{ name: 'Personal Training', path: '/personal-training' }])],
    },
    {
        path: '/about',
        name: 'About',
        title: 'About Us | Calisthenics Lab India, Kondapur',
        description: 'Meet Calisthenics Lab India: founded by Aman Bisht, a several-time national calisthenics champion, with a coaching team of three in Kondapur, Hyderabad.',
        h1: 'About Calisthenics Lab India',
        image: '/images/goa/aman.jpg',
        lastmod: UPDATED,
        schemas: [founderSchema, breadcrumbSchema([{ name: 'About', path: '/about' }])],
    },
    {
        path: founder.path,
        name: 'Aman Bisht',
        title: 'Aman Bisht | Calisthenics Athlete & Coach, Hyderabad',
        description: 'Aman Bisht founded Hyderabad Calisthenics, the city\'s first calisthenics community, and two academies. He has represented India three times.',
        h1: 'Aman Bisht',
        image: '/images/goa/aman.jpg',
        lastmod: '2027-01-01',
        schemas: [founderProfileSchema, breadcrumbSchema([{ name: 'About', path: '/about' }, { name: 'Aman Bisht', path: founder.path }])],
    },
    {
        path: '/contact',
        name: 'Contact',
        title: 'Contact & Location | Calisthenics Lab India, Kondapur',
        description: 'Find Calisthenics Lab India on Kondapur Road, Hyderabad 500084. Batch hours, map, phone and WhatsApp: +91 88267 62234. Near HITEC City and Gachibowli.',
        h1: 'Contact Calisthenics Lab India',
        image: '/images/cali_hero_bg.jpg',
        lastmod: KIDS_TIMINGS_UPDATED,
        schemas: [localBusinessSchema, breadcrumbSchema([{ name: 'Contact', path: '/contact' }])],
    },
    {
        path: '/blog',
        name: 'Blog',
        title: 'Calisthenics Blog | Tips from Calisthenics Lab India',
        description: 'Calisthenics guides from our coaches in Hyderabad: your first pull-up, where beginners should start, and how calisthenics compares with the gym.',
        h1: 'Calisthenics Blog',
        image: '/images/goa/move.jpg',
        lastmod: UPDATED,
        schemas: [breadcrumbSchema([{ name: 'Blog', path: '/blog' }])],
    },
];

const postPages: PageMeta[] = blogPosts.map(post => ({
    path: `/blog/${post.slug}`,
    name: post.title,
    // Longest brand suffix that keeps the title within 60 characters.
    title: [`${post.title} | Calisthenics Lab India`, `${post.title} | Calisthenics Lab`, post.title].find(t => t.length <= 60)!,
    description: post.description,
    h1: post.title,
    image: post.image.replace(/\.webp$/, '.jpg'),
    lastmod: post.dateModified ?? post.datePublished,
    schemas: [
        {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: post.title,
            description: post.description,
            image: abs(post.image.replace(/\.webp$/, '.jpg')),
            datePublished: `${post.datePublished}T09:00:00+05:30`,
            dateModified: `${post.dateModified ?? post.datePublished}T09:00:00+05:30`,
            author: { '@type': 'Person', '@id': FOUNDER_ID, name: business.founder.name, url: abs('/about') },
            publisher: businessRef,
            mainEntityOfPage: abs(`/blog/${post.slug}`),
        },
        breadcrumbSchema([{ name: 'Blog', path: '/blog' }, { name: post.title, path: `/blog/${post.slug}` }]),
    ],
}));

const extraPages: PageMeta[] = [
    {
        path: '/sneh-retreats',
        name: 'Sneh Retreats',
        title: 'Sneh Retreats | Private, Corporate & Family Retreats',
        description: 'Sneh Retreats hosts yoga and calisthenics retreats in India. Next: Uttarakhand, 24–29 March 2027. We also plan private, corporate and family retreats.',
        h1: 'Sneh Retreats',
        image: '/images/sneh/mountains.jpg',
        lastmod: '2026-12-30',
        schemas: [breadcrumbSchema([{ name: 'Sneh Retreats', path: '/sneh-retreats' }])],
    },
    {
        path: '/retreats/uttarakhand-2027',
        name: 'Uttarakhand Retreat',
        title: 'Uttarakhand Retreat · 24–29 March 2027 | Sneh Retreats',
        description: 'Six days of yoga, calisthenics and breathwork by the Ganga and in the Himalayas: Rishikesh, Mussoorie and Dehradun, 24–29 March 2027. WhatsApp to reserve.',
        h1: 'Uttarakhand Retreat',
        image: '/images/sneh/uttarakhand-2027/og.jpg',
        lastmod: '2026-12-21',
        schemas: [uttarakhandEventSchema, breadcrumbSchema([{ name: 'Sneh Retreats', path: '/sneh-retreats' }, { name: 'Uttarakhand Retreat', path: '/retreats/uttarakhand-2027' }])],
    },
    {
        path: '/goa-retreat',
        name: 'Strength & Stillness, Goa',
        title: 'Strength & Stillness Goa Retreat | Sneh Retreats',
        description: 'Sneh Retreats: our Goa retreat (10–13 Dec 2026) of calisthenics, yoga, breathwork and sound baths by the sea. Next: Uttarakhand, March 2027.',
        h1: 'Strength & Stillness',
        image: '/images/goa/cover.jpg',
        lastmod: UPDATED,
        schemas: [goaEventSchema, breadcrumbSchema([{ name: 'Sneh Retreats', path: '/sneh-retreats' }, { name: 'Strength & Stillness, Goa', path: '/goa-retreat' }])],
    },
    {
        path: '/yog-lab',
        name: 'The Yog Lab',
        title: 'Yoga Classes in Kondapur & Gachibowli | The Yog Lab',
        description: 'Yoga classes in Kondapur & Gachibowli, Hyderabad with Coach Likhit: morning group class 3 days a week, plus 1-on-1 yoga for posture or PCOD goals.',
        h1: 'Yoga Classes in Kondapur & Gachibowli, Hyderabad',
        image: '/images/goa/breathe.jpg',
        lastmod: UPDATED,
        schemas: [...yogaServices, faqSchema(yogFaqs), breadcrumbSchema([{ name: 'The Yog Lab', path: '/yog-lab' }])],
    },
];

export const notFoundPage: PageMeta = {
    path: '/404',
    name: 'Page not found',
    title: 'Page Not Found | Calisthenics Lab India',
    description: 'This page does not exist. Find calisthenics classes, kids programs, personal coaching and yoga at Calisthenics Lab India, Kondapur.',
    h1: 'Page not found',
    image: '/images/cali_hero_bg.jpg',
    lastmod: UPDATED,
    noindex: true,
    schemas: [],
};

export const pages: PageMeta[] = [...corePages, ...postPages, ...extraPages];

export function getPageMeta(path: string): PageMeta {
    return pages.find(p => p.path === path) ?? notFoundPage;
}

export function absoluteUrl(path: string) {
    return abs(path);
}
