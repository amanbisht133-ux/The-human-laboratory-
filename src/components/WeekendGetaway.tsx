import { useEffect } from 'react';
import { WEEKEND_GETAWAY_ID, WEEKEND_GETAWAY_REGISTER_URL, weekendGetaway } from '../data/weekendGetaway';
import { trackPixelEvent } from '../lib/metaPixel';

/** Weekend getaways section. "Register" opens WhatsApp with the message ready to send. */
export default function WeekendGetaway() {
    const { name, dates, place, activities, photos } = weekendGetaway;

    // The page loads lazily, so the browser's own jump to the section can miss it.
    useEffect(() => {
        if (window.location.hash === `#${WEEKEND_GETAWAY_ID}`) {
            document.getElementById(WEEKEND_GETAWAY_ID)?.scrollIntoView({ behavior: 'instant' });
        }
    }, []);

    return (
        <section id={WEEKEND_GETAWAY_ID} className="px-4 md:px-6 pt-12 md:pt-20">
            <div className="max-w-5xl mx-auto">
                <h2 className="px-2 md:px-0 font-italiana text-4xl md:text-5xl leading-tight">Weekend getaways</h2>
                <div className="mt-5 md:mt-7 rounded-[1.75rem] overflow-hidden bg-white border border-espresso/10 md:grid md:grid-cols-[1.25fr_1fr]">
                    <div className="grid grid-cols-2 gap-1 content-start">
                        {photos.map(({ src, alt }, i) => (
                            <img
                                key={src}
                                src={src}
                                alt={alt}
                                width="1252"
                                height="938"
                                loading="lazy"
                                className={`w-full aspect-[4/3] object-cover ${i === 0 ? 'col-span-2' : ''}`}
                            />
                        ))}
                    </div>
                    <div className="p-6 md:p-10 flex flex-col justify-center">
                        <h3 className="font-italiana text-[2.4rem] md:text-5xl leading-[1.02]">{name}</h3>
                        <p className="mt-3 text-lg font-semibold text-rust">{dates}</p>
                        <p className="mt-1 text-base text-espresso/80">{place}</p>
                        <ul className="mt-5 flex flex-wrap gap-2">
                            {activities.map(activity => (
                                <li key={activity} className="rounded-full bg-sand px-3.5 py-1.5 text-[15px]">{activity}</li>
                            ))}
                        </ul>
                        <a
                            href={WEEKEND_GETAWAY_REGISTER_URL}
                            target="_blank"
                            rel="noreferrer"
                            onClick={() => trackPixelEvent('Lead', { content_name: 'Weekend Getaway Registration' })}
                            className="btn-rust mt-7 px-7 py-4"
                        >
                            Register on WhatsApp
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
