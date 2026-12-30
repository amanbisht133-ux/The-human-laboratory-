import { Phone } from 'lucide-react';
import RetreatBox from '../components/RetreatBox';
import UpcomingRetreat from '../components/UpcomingRetreat';
import WeekendGetaway from '../components/WeekendGetaway';
import { business } from '../data/business';
import { CUSTOM_RETREATS, CUSTOM_RETREAT_URL, SNEH_PATH } from '../data/goaRetreat';
import { usePageMeta } from '../hooks/usePageMeta';
import { useReveal } from '../hooks/useReveal';
import { trackPixelEvent } from '../lib/metaPixel';

// Sneh Retreats brand page. Each past retreat is one small box that opens its
// own page; its facilitators, photos and schedule are never repeated here.
export default function SnehRetreats() {
    usePageMeta(SNEH_PATH);
    useReveal();

    return (
        <div className="bg-sand text-espresso font-dm overflow-x-hidden">
            <section className="px-6 pt-10 md:pt-16 pb-9 md:pb-12 text-center animate-reveal">
                <h1>
                    <img src="/images/sneh/logo.webp" alt="Sneh Retreats" width="560" height="734" fetchPriority="high" className="mx-auto h-52 md:h-72 w-auto" />
                </h1>
                <p className="mt-6 mx-auto max-w-sm md:max-w-lg text-base md:text-lg leading-relaxed text-espresso/80">
                    Sneh means love, and that is how we host. Move, breathe and rest with us, away from the city.
                </p>
            </section>

            <section className="px-4 md:px-6" aria-label="Upcoming retreat">
                <UpcomingRetreat className="max-w-5xl mx-auto" />
            </section>

            <WeekendGetaway />

            <section className="px-4 md:px-6 pt-12 md:pt-20 pb-14 md:pb-24">
                <div className="max-w-5xl mx-auto">
                    <h2 className="px-2 md:px-0 font-italiana text-4xl md:text-5xl leading-tight reveal">Our work</h2>
                    <RetreatBox className="mt-5 md:mt-7 reveal" />
                </div>
            </section>

            <section className="px-6 py-14 md:py-24 bg-[#1f3a32] text-[#f5eedf]" id="custom">
                <div className="max-w-5xl mx-auto md:grid md:grid-cols-2 md:gap-x-16 md:items-center">
                    <div className="reveal">
                        <h2 className="font-italiana text-[2.7rem] md:text-6xl leading-[1.02]">A retreat made for your people</h2>
                        <p className="mt-4 text-base md:text-lg leading-relaxed text-[#f5eedf]/85">
                            Tell us who is coming and what you need. We will plan the place, the days and the sessions around you.
                        </p>
                    </div>
                    <dl className="mt-8 md:mt-0 border-t border-[#f5eedf]/25 reveal">
                        {CUSTOM_RETREATS.map(({ title, text }) => (
                            <div key={title} className="grid grid-cols-[7.5rem_1fr] md:grid-cols-[9rem_1fr] items-baseline gap-3 py-4 border-b border-[#f5eedf]/25">
                                <dt className="font-italiana text-2xl md:text-3xl">{title}</dt>
                                <dd className="text-[15px] leading-snug text-[#f5eedf]/85">{text}</dd>
                            </div>
                        ))}
                    </dl>
                    <div className="mt-9 md:col-span-2 flex flex-col sm:flex-row sm:items-center gap-4 reveal">
                        <a
                            href={CUSTOM_RETREAT_URL}
                            target="_blank"
                            rel="noreferrer"
                            onClick={() => trackPixelEvent('Lead', { content_name: 'Custom Retreat Consultation' })}
                            className="btn-rust px-7 py-4"
                        >
                            Book a consultation
                        </a>
                        <a
                            href={business.phoneHref}
                            onClick={() => trackPixelEvent('Contact', { content_name: 'Custom Retreat Call' })}
                            className="inline-flex items-center justify-center gap-2.5 rounded-full border border-[#f5eedf]/50 px-7 py-3.5 text-lg font-semibold hover:bg-[#f5eedf] hover:text-[#1f3a32] transition-colors"
                        >
                            <Phone size={18} aria-hidden="true" /> Call 88267 62234
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}
