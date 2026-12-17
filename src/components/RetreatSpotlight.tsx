import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Mountain } from 'lucide-react';
import { retreat, RETREAT_PATH, MOUNTAIN_WAITLIST_URL, SNEH_RETREATS, RETREAT_MOMENTS } from '../data/goaRetreat';
import { trackPixelEvent } from '../lib/metaPixel';

const R = '/images/goa/retreat-2026';

/** Home-page Sneh Retreats section: an "Upcoming" box, then "Our Work" boxes that open each past retreat. */
export default function RetreatSpotlight() {
    return (
        <section className="relative py-16 md:py-24 px-4 md:px-6 section-glow overflow-hidden" id="activities">
            <div className="max-w-5xl mx-auto">
                <div className="text-center mb-10 md:mb-14 reveal">
                    <span className="eyebrow">{SNEH_RETREATS}</span>
                    <h2 className="mt-4 font-condensed uppercase text-white text-5xl md:text-7xl leading-[0.9] tracking-wide">
                        Beyond <span className="ember-text">The Lab</span>
                    </h2>
                    <p className="mt-4 max-w-xl mx-auto font-dm text-white/70 text-[15px] leading-relaxed">
                        Retreats with calisthenics, yoga and like-minded people, away from the city.
                    </p>
                </div>

                {/* UPCOMING */}
                <h3 className="mb-3 font-condensed uppercase tracking-[0.2em] text-white/60 text-sm reveal">Upcoming</h3>
                <div className="relative rounded-[1.75rem] overflow-hidden bg-espresso text-white reveal">
                    <img src={`${R}/jungle-light.webp`} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover opacity-40" />
                    <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/75 to-espresso/25"></div>
                    <div className="relative p-6 md:p-10 flex flex-col md:flex-row md:items-end gap-6">
                        <div className="flex-1">
                            <span className="inline-flex items-center gap-2 rounded-full bg-rust px-3 py-1.5 brochure-label !tracking-[0.2em] text-white">
                                <Mountain size={14} /> Dates soon
                            </span>
                            <p className="mt-4 font-italiana text-5xl md:text-6xl leading-[0.95] tracking-[0.03em]">Into the Mountains</p>
                            <p className="mt-3 max-w-lg font-dm text-[15px] leading-relaxed text-white/80">
                                Our next retreat heads to the hills: training, yoga, treks and slow mountain evenings.
                            </p>
                        </div>
                        <a
                            href={MOUNTAIN_WAITLIST_URL}
                            target="_blank"
                            rel="noreferrer"
                            onClick={() => trackPixelEvent('Lead', { content_name: 'Mountain Retreat Waitlist' })}
                            className="btn-rust px-7 py-4 whitespace-nowrap self-start md:self-auto"
                        >
                            Get early access <ArrowUpRight size={16} />
                        </a>
                    </div>
                </div>

                {/* OUR WORK: one closed box per retreat, tap to open */}
                <h3 className="mt-12 mb-3 font-condensed uppercase tracking-[0.2em] text-white/60 text-sm reveal">Our Work</h3>
                <Link
                    to={RETREAT_PATH}
                    className="group block rounded-[1.75rem] overflow-hidden bg-sand text-espresso shadow-[0_40px_90px_-40px_rgba(243,131,32,0.45)] reveal"
                >
                    <div className="relative h-56 md:h-72 overflow-hidden">
                        <img
                            src={`${R}/beach-group.webp`}
                            alt="Strength & Stillness retreat group on the beach in Goa"
                            width="1200"
                            height="1600"
                            loading="lazy"
                            className="absolute inset-0 w-full h-full object-cover object-[50%_58%] transition-transform duration-[1.4s] ease-out group-hover:scale-105"
                        />
                        <span className="absolute left-4 top-4 rounded-full bg-espresso/80 backdrop-blur px-3 py-1.5 brochure-label !tracking-[0.2em] text-white">Completed</span>
                    </div>
                    <div className="p-6 md:p-8 flex items-center gap-4">
                        <div className="flex-1 min-w-0">
                            <p className="brochure-label text-rust">Goa · {retreat.shortDates}</p>
                            <p className="mt-2 font-italiana text-3xl md:text-4xl leading-none tracking-[0.03em]">Strength &amp; Stillness</p>
                            <p className="mt-2 font-dm text-sm text-espresso/70">4 days by the sea · {RETREAT_MOMENTS.length} moments</p>
                        </div>
                        <span className="shrink-0 size-12 rounded-full bg-rust text-white flex items-center justify-center transition-transform group-hover:translate-x-1" aria-hidden="true">
                            <ArrowRight size={20} />
                        </span>
                    </div>
                </Link>
            </div>
        </section>
    );
}
