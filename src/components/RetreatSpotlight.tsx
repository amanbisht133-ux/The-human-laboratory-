import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Mountain } from 'lucide-react';
import { retreat, RETREAT_PATH, MOUNTAIN_WAITLIST_URL, SNEH_RETREATS } from '../data/goaRetreat';
import { trackPixelEvent } from '../lib/metaPixel';

const GOA = '/images/goa';
// Moments from Strength & Stillness, our Goa retreat
const GOA_PHOTOS = [
    { src: `${GOA}/cover.webp`, alt: 'Retreat group on the beach', className: 'col-span-2 row-span-2', pos: 'object-[50%_72%]' },
    { src: `${GOA}/move.webp`, alt: 'Calisthenics session by the sea', className: '', pos: 'object-center' },
    { src: `${GOA}/breathe.webp`, alt: 'Yoga and breathwork', className: '', pos: 'object-center' },
    { src: `${GOA}/celebrate.webp`, alt: 'Music jam in the evening', className: '', pos: 'object-center' },
    { src: `${GOA}/handstand.webp`, alt: 'Handstand practice', className: '', pos: 'object-center' }
];

/** Home-page "Beyond The Lab" section: Sneh Retreats, next retreat + the one just finished. */
export default function RetreatSpotlight() {
    return (
        <section className="relative py-16 md:py-24 px-4 md:px-6 section-glow overflow-hidden" id="activities">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-10 md:mb-14 reveal">
                    <span className="eyebrow">{SNEH_RETREATS}</span>
                    <h2 className="mt-4 font-condensed uppercase text-white text-5xl md:text-7xl leading-[0.9] tracking-wide">
                        Beyond <span className="ember-text">The Lab</span>
                    </h2>
                    <p className="mt-4 max-w-xl mx-auto font-dm text-white/70 text-[15px] leading-relaxed">
                        Retreats with calisthenics, yoga and like-minded people, away from the city.
                    </p>
                </div>

                {/* UP NEXT: the mountains */}
                <div className="relative rounded-[2rem] overflow-hidden bg-espresso text-white reveal">
                    <img
                        src={`${GOA}/jungle.webp`}
                        alt=""
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover opacity-35"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/75 to-espresso/30"></div>
                    <div className="relative p-7 md:p-12 flex flex-col md:flex-row md:items-end gap-8">
                        <div className="flex-1">
                            <span className="inline-flex items-center gap-2 rounded-full bg-rust px-3 py-1.5 brochure-label !tracking-[0.2em] text-white">
                                <Mountain size={14} /> Up next
                            </span>
                            <h3 className="mt-5 font-italiana text-5xl md:text-7xl leading-[0.95] tracking-[0.03em]">Into the Mountains</h3>
                            <p className="mt-4 max-w-lg font-dm text-[15px] leading-relaxed text-white/80">
                                Our next retreat heads to the hills: training, yoga, treks and slow mountain evenings. Dates are being finalised.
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

                {/* JUST WRAPPED: Strength & Stillness, Goa */}
                <Link
                    to={RETREAT_PATH}
                    className="group mt-6 grid lg:grid-cols-[1.1fr_1fr] rounded-[2rem] overflow-hidden bg-sand text-espresso shadow-[0_40px_90px_-40px_rgba(243,131,32,0.45)] reveal"
                >
                    <div className="grid grid-cols-3 grid-rows-2 gap-1.5 p-1.5 h-[320px] md:h-[420px]">
                        {GOA_PHOTOS.map(p => (
                            <div key={p.src} className={`relative overflow-hidden rounded-2xl ${p.className}`}>
                                <img
                                    src={p.src}
                                    alt={p.alt}
                                    loading="lazy"
                                    className={`absolute inset-0 w-full h-full object-cover ${p.pos} transition-transform duration-[1.4s] ease-out group-hover:scale-105`}
                                />
                            </div>
                        ))}
                    </div>

                    <div className="p-7 md:p-10 lg:p-12 flex flex-col">
                        <p className="brochure-label text-rust">Just wrapped · Goa · {retreat.shortDates}</p>
                        <h3 className="mt-3 font-italiana leading-none">
                            <span className="block text-5xl md:text-6xl tracking-[0.04em]">STRENGTH</span>
                            <span className="block mt-2 font-work font-medium text-rust text-sm md:text-base tracking-[0.42em]">&amp; STILLNESS</span>
                        </h3>
                        <p className="mt-5 font-dm text-[15px] leading-relaxed text-espresso/75">
                            Four days by the sea: calisthenics on the sand, daily yoga, a sound bath under the stars, a sunrise jungle trek and a bonfire jam. Strangers on day one, friends by the last.
                        </p>
                        <div className="mt-5 flex flex-wrap gap-2">
                            {retreat.experiences.map(e => (
                                <span key={e.kicker} className="rounded-full border border-espresso/20 px-3 py-1 brochure-label !tracking-[0.18em] text-espresso/70">{e.kicker}</span>
                            ))}
                        </div>
                        <span className="mt-auto pt-8 inline-flex items-center gap-2 font-work font-semibold text-xs tracking-[0.2em] uppercase text-rust group-hover:text-espresso transition-colors">
                            See how it went <ArrowRight size={16} />
                        </span>
                    </div>
                </Link>
            </div>
        </section>
    );
}
