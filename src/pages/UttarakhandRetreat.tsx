import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Check, Download, X } from 'lucide-react';
import RegisterTab from '../components/RegisterTab';
import RegistrationModal from '../components/RegistrationModal';
import UttarakhandMap from '../components/UttarakhandMap';
import { business } from '../data/business';
import { SNEH_PATH, SNEH_RETREATS } from '../data/goaRetreat';
import { SNEH_INSTAGRAM, UK_PATH, UK_PDF, ukPricing, ukRetreat, type UkPhoto } from '../data/uttarakhandRetreat';
import { usePageMeta } from '../hooks/usePageMeta';
import { useReveal } from '../hooks/useReveal';
import { trackPixelCustom, trackPixelEvent } from '../lib/metaPixel';
import imageSizes from '../data/imageSizes.json';

// Sneh Retreats: Uttarakhand Retreat page, built from the itinerary PDF.
// Look: warm ivory and deep forest green, thin gold accents, Cormorant Garamond
// headings with Manrope text. Phone first. Registering lives only in the tab fixed
// to the right edge (RegisterTab), which opens the Tally form in a pop-up.

const sizeOf = (src: string) => (imageSizes as Record<string, number[]>)[src] ?? [];

const trackCall = (where: string) => trackPixelEvent('Contact', { content_name: 'Uttarakhand Retreat Call', placement: where });
const trackPdf = (where: string) => trackPixelCustom('ItineraryDownload', { content_name: 'Uttarakhand Retreat PDF', placement: where });

function Kicker({ children, light = false }: { children: ReactNode; light?: boolean }) {
    return <p className={`font-manrope text-[11px] font-semibold uppercase tracking-[0.28em] ${light ? 'text-gold' : 'text-gold-deep'}`}>{children}</p>;
}

function Heading({ kicker, children, light = false, center = false }: { kicker: string; children: ReactNode; light?: boolean; center?: boolean }) {
    return (
        <div className={`reveal ${center ? 'text-center' : ''}`}>
            <Kicker light={light}>{kicker}</Kicker>
            <h2 className={`mt-3 font-cormorant font-medium text-[2.6rem] md:text-6xl leading-[1.02] ${light ? 'text-ivory' : 'text-forest'}`}>{children}</h2>
        </div>
    );
}

// lazy=false for images inside the sideways-scrolling day row: iPhone Safari can fail to
// load lazy images that start off-screen inside a horizontal scroller.
function Img({ photo, sizes = '100vw', className = '', eager = false, lazy = true }: { photo: UkPhoto; sizes?: string; className?: string; eager?: boolean; lazy?: boolean }) {
    const [w, h] = sizeOf(photo.src);
    return (
        <img
            src={photo.src}
            srcSet={photo.srcSet}
            sizes={sizes}
            alt={photo.alt}
            width={w}
            height={h}
            loading={eager || !lazy ? 'eager' : 'lazy'}
            decoding="async"
            fetchPriority={eager ? 'high' : undefined}
            className={className}
        />
    );
}

const inr = (n: number) => '₹' + n.toLocaleString('en-IN');

/* Price, early-bird offer and an instalment picker with a progress line. */
function PriceBlock() {
    const P = ukPricing;
    const [early, setEarly] = useState(true);
    const [count, setCount] = useState<4 | 5>(4);
    const total = early ? P.earlyBird : P.price;
    const each = Math.round(total / count);
    const dates = P.plans[count];
    const chip = (on: boolean) =>
        `min-h-10 rounded-full px-4 font-manrope text-[12.5px] font-semibold transition-colors ${on ? 'bg-forest text-ivory' : 'bg-white text-forest border border-forest/15'}`;
    return (
        <section className="px-6 pb-16 md:pb-24" id="price" aria-label="Price and instalments">
            <div className="max-w-3xl mx-auto rounded-[1.75rem] bg-forest text-ivory p-6 md:p-10">
                <p className="font-manrope text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">The investment</p>
                <div className="mt-4 grid gap-5 md:grid-cols-2 md:gap-8">
                    <div>
                        <p className="font-cormorant text-[3rem] leading-none">{inr(P.earlyBird)}</p>
                        <p className="mt-2 font-manrope text-[13px] text-ivory/75">Early bird · first {P.earlyBirdSeats} bookings only</p>
                    </div>
                    <div className="md:border-l md:border-ivory/15 md:pl-8">
                        <p className="font-cormorant text-[2.1rem] leading-none text-ivory/80">{inr(P.price)}</p>
                        <p className="mt-2 font-manrope text-[13px] text-ivory/60">Regular price, after the first {P.earlyBirdSeats}</p>
                    </div>
                </div>
                <p className="mt-4 font-manrope text-[12px] text-ivory/50">Per person, twin sharing, + GST. Everything in “What’s included” is covered.</p>

                <div className="mt-8 rounded-[1.25rem] bg-ivory text-ink-soft p-5 md:p-7">
                    <h3 className="font-cormorant text-[1.75rem] leading-tight text-forest">Pay in easy instalments</h3>
                    <p className="mt-1.5 font-manrope text-[13.5px] text-ink-soft/75">Split it into 4 or 5 parts. Start whenever you like; the last one is due by {P.lastInstalment}.</p>
                    <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Choose your plan">
                        <button type="button" className={chip(early)} onClick={() => setEarly(true)}>Early bird</button>
                        <button type="button" className={chip(!early)} onClick={() => setEarly(false)}>Regular</button>
                        <span className="basis-full h-0" aria-hidden="true" />
                        <button type="button" className={chip(count === 4)} onClick={() => setCount(4)}>4 instalments</button>
                        <button type="button" className={chip(count === 5)} onClick={() => setCount(5)}>5 instalments</button>
                    </div>
                    <p className="mt-5 font-manrope text-[14px]"><span className="font-cormorant text-[2rem] text-forest align-middle">{inr(each)}</span> <span className="text-ink-soft/70">× {count} instalments</span></p>

                    {/* Progress line: each dot is one instalment paid */}
                    <ol className="relative mt-6 flex justify-between">
                        <span className="absolute left-3 right-3 top-3 h-px bg-forest/20" aria-hidden="true" />
                        {dates.map((d, i) => (
                            <li key={d} className="relative z-10 flex w-14 flex-col items-center text-center">
                                <span className={`flex h-6 w-6 items-center justify-center rounded-full font-manrope text-[11px] font-bold ${i === dates.length - 1 ? 'bg-gold text-forest' : 'bg-forest text-ivory'}`}>{i + 1}</span>
                                <span className="mt-2 font-manrope text-[11px] font-semibold text-forest">{d}</span>
                                <span className="font-manrope text-[10.5px] text-ink-soft/60">{i === dates.length - 1 ? 'All done' : `${i + 1} of ${count} paid`}</span>
                            </li>
                        ))}
                    </ol>
                    <p className="mt-5 font-manrope text-[11.5px] text-ink-soft/55">Dates are a suggestion. Book with your first instalment and we’ll fix your dates together on WhatsApp.</p>
                </div>
            </div>
        </section>
    );
}

export default function UttarakhandRetreat() {
    usePageMeta(UK_PATH);
    useReveal();

    const heroRef = useRef<HTMLElement>(null);

    // Registration form pop-up
    const [formOpen, setFormOpen] = useState(false);
    const openForm = () => {
        trackPixelCustom('RegisterOpen', { content_name: 'Uttarakhand Retreat' });
        setFormOpen(true);
    };

    const r = ukRetreat;

    return (
        <div className="bg-ivory text-ink-soft font-manrope overflow-x-hidden">
            {formOpen && <RegistrationModal onClose={() => setFormOpen(false)} />}
            <RegisterTab heroRef={heroRef} onRegister={openForm} />

            <Link to={SNEH_PATH} className="block bg-forest text-ivory/85 px-4 py-3 text-center hover:text-gold transition-colors">
                <span className="font-manrope text-[11px] font-semibold uppercase tracking-[0.24em]">← {SNEH_RETREATS} · All retreats</span>
            </Link>

            {/* Hero: photo first, words below it, so nothing sits on the people in the raft */}
            <section ref={heroRef} className="md:grid md:grid-cols-[1fr_1.15fr] md:items-stretch">
                <div className="md:order-2 relative aspect-[3/2] md:aspect-auto md:min-h-[34rem] overflow-hidden">
                    <Img photo={r.cover} eager sizes="(min-width: 768px) 55vw, 100vw" className="absolute inset-0 h-full w-full object-cover object-[45%_55%]" />
                </div>
                <div className="bg-forest text-ivory px-6 pt-6 pb-7 md:px-14 md:py-16 flex flex-col justify-center">
                    <div className="flex items-center gap-3">
                        <span className="rounded-full border border-gold/60 px-3 py-1 font-manrope text-[10.5px] font-semibold uppercase tracking-[0.22em] text-gold">Upcoming</span>
                        <span className="font-manrope text-[13px] text-ivory/65">{SNEH_RETREATS}</span>
                    </div>
                    <h1 className="mt-4 font-cormorant font-medium text-[11.6vw] sm:text-[3.6rem] md:text-[5.2rem] leading-[0.95]">{r.name}</h1>
                    <p className="mt-2 font-cormorant italic text-[1.35rem] md:mt-4 md:text-2xl text-gold">{r.places}</p>
                    <div className="mt-4 md:mt-6 flex items-center gap-4 font-manrope text-[14px] text-ivory/85">
                        <span>{r.dates}</span>
                        <span aria-hidden="true" className="h-4 w-px bg-ivory/30"></span>
                        <span>{r.length}</span>
                    </div>
                </div>
            </section>

            {/* Welcome note */}
            <section className="px-6 pt-9 pb-11 md:py-24">
                <div className="max-w-2xl mx-auto text-center reveal">
                    <Kicker>A note from us</Kicker>
                    <h2 className="mt-3 font-cormorant font-medium text-[2.6rem] md:text-6xl leading-[1.02] text-forest">{r.welcome.title}</h2>
                    <div className="mx-auto mt-6 h-px w-14 bg-gold"></div>
                    <div className="mt-6 space-y-3 font-cormorant text-[1.35rem] md:text-[1.6rem] leading-snug text-ink-soft/85">
                        {r.welcome.lines.slice(0, 3).map(line => <p key={line}>{line}</p>)}
                        <p className="italic text-forest">{r.welcome.lines[3]}</p>
                    </div>
                    <p className="mt-6 font-manrope text-[12px] font-semibold uppercase tracking-[0.24em] text-gold-deep">{r.welcome.signature}</p>
                </div>
            </section>

            {/* The whole trip on one screen; each place opens a sheet with what happens there */}
            <section className="bg-forest text-ivory px-3 pt-10 pb-10 md:px-6 md:py-20" id="six-days" aria-label="The journey on a map">
                <h2 className="text-center font-cormorant text-[2.6rem] font-medium leading-[1.02] md:text-6xl">The journey</h2>
                <p className="mb-5 mt-2 text-center font-manrope text-[14px] text-ivory/70 md:mb-8">Tap a place to see what we do there.</p>
                <UttarakhandMap />
            </section>

            {/* Day by day: every timing shown openly, three days per row (swipe on phones) */}
            <section className="py-16 md:py-24" id="day-by-day">
                <div className="max-w-6xl mx-auto">
                    <div className="px-6"><Heading kicker="Full timings">Day by day</Heading></div>
                    <p className="mt-3 px-6 font-manrope text-[13px] text-ink-soft/60 md:hidden">Swipe to see all six days →</p>
                    <ol className="mt-7 flex md:grid md:grid-cols-3 gap-4 md:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory scroll-px-6 px-6 pb-4 md:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                        {r.days.map((day, i) => (
                            <li key={day.label} className="snap-start shrink-0 w-[82%] sm:w-[48%] md:w-auto rounded-[1.5rem] bg-white/70 border border-forest/10 overflow-hidden flex flex-col">
                                <div className="relative aspect-[16/9] overflow-hidden">
                                    <Img photo={day.photo} lazy={false} sizes="(min-width: 768px) 360px, 82vw" className="absolute inset-0 h-full w-full object-cover" />
                                    <span className="absolute left-4 top-4 rounded-full bg-forest/85 px-3 py-1 font-manrope text-[10.5px] font-semibold uppercase tracking-[0.2em] text-gold">Day {String(i + 1).padStart(2, '0')}</span>
                                </div>
                                <div className="p-5 md:p-6 flex-1">
                                    <p className="font-manrope text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-deep">{day.label.split(' · ')[1]}</p>
                                    <h3 className="mt-1.5 font-cormorant font-medium text-[1.9rem] leading-tight text-forest">{day.title}</h3>
                                    <ul className="mt-4 border-t border-forest/10">
                                        {day.schedule.map(([time, what]) => (
                                            <li key={time + what} className="grid grid-cols-[4.9rem_1fr] gap-2 border-b border-forest/[0.07] py-2.5 text-[13.5px] leading-snug">
                                                <span className="font-semibold text-gold-deep tabular-nums">{time}</span>
                                                <span>{what}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            <PriceBlock />

            {/* Daily practice */}
            <section className="bg-forest text-ivory px-4 md:px-6 py-16 md:py-24">
                <div className="max-w-5xl mx-auto">
                    <div className="px-2 md:px-0"><Heading kicker="Every day" light>Your daily practice</Heading></div>
                    <ul className="mt-9 grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-5">
                        {r.practice.map(p => {
                            const [w, h] = sizeOf(p.src);
                            return (
                                <li key={p.title} className="overflow-hidden rounded-[1.25rem] bg-forest-soft reveal">
                                    <img src={p.src} alt={p.title} width={w} height={h} loading="lazy" className="aspect-[3/2] w-full object-cover" />
                                    <div className="p-3.5 md:p-5">
                                        <p className="font-cormorant font-medium text-[1.3rem] md:text-2xl leading-tight text-ivory">{p.title}</p>
                                        <p className="mt-1 text-[12.5px] md:text-sm leading-snug text-ivory/65">{p.text}</p>
                                    </div>
                                </li>
                            );
                        })}
                    </ul>
                    <p className="mt-5 px-2 md:px-0 text-[11.5px] text-ivory/50">{r.practiceNote}</p>
                </div>
            </section>

            {/* Included / not included */}
            <section className="px-6 py-16 md:py-24">
                <div className="max-w-5xl mx-auto md:grid md:grid-cols-[1.4fr_1fr] md:gap-16">
                    <div className="reveal">
                        <Kicker>The retreat covers</Kicker>
                        <h2 className="mt-3 font-cormorant font-medium text-[2.6rem] md:text-5xl leading-tight text-forest">What&rsquo;s included</h2>
                        <ul className="mt-6">
                            {r.included.map(item => (
                                <li key={item} className="flex gap-3.5 border-b border-forest/[0.08] py-2.5 text-[15px] leading-snug">
                                    <Check size={16} strokeWidth={2.2} className="mt-0.5 shrink-0 text-gold-deep" aria-hidden="true" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="mt-12 md:mt-0 reveal">
                        <Kicker>On your own</Kicker>
                        <h2 className="mt-3 font-cormorant font-medium text-[2.6rem] md:text-5xl leading-tight text-forest">Not included</h2>
                        <ul className="mt-6">
                            {r.notIncluded.map(item => (
                                <li key={item} className="flex gap-3.5 border-b border-forest/[0.08] py-2.5 text-[15px] leading-snug text-ink-soft/80">
                                    <X size={16} strokeWidth={2.2} className="mt-0.5 shrink-0 text-ink-soft/40" aria-hidden="true" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {/* Before you go */}
            <section className="px-4 md:px-6 pb-16 md:pb-24">
                <div className="max-w-5xl mx-auto">
                    <div className="px-2 md:px-0"><Heading kicker="Get ready">Before you go</Heading></div>
                    <div className="mt-8 grid gap-4 md:grid-cols-2 md:gap-6">
                        <div className="rounded-[1.5rem] bg-white/70 border border-forest/10 p-6 md:p-8 reveal">
                            <p className="font-cormorant font-medium text-[1.7rem] text-forest">What to pack</p>
                            <ul className="mt-4 space-y-2.5">
                                {r.pack.map(item => (
                                    <li key={item} className="flex gap-3 text-[15px] leading-snug">
                                        <span aria-hidden="true" className="mt-[0.6rem] h-px w-3 shrink-0 bg-gold-deep"></span>
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="rounded-[1.5rem] bg-forest text-ivory p-6 md:p-8 reveal">
                            <p className="font-cormorant font-medium text-[1.7rem] text-gold">Good to know</p>
                            <ul className="mt-4 space-y-3">
                                {r.goodToKnow.map(item => (
                                    <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-ivory/90">
                                        <span aria-hidden="true" className="mt-[0.75rem] h-px w-3 shrink-0 bg-gold"></span>
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Closing call to action: photo on top, words below it */}
            <section className="bg-[#0f1a22] text-ivory">
                <div className="relative aspect-[16/10] md:aspect-[21/8] overflow-hidden">
                    <Img photo={r.closingPhoto} className="absolute inset-0 h-full w-full object-cover" />
                    <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#0f1a22] to-transparent"></div>
                </div>
                <div className="px-6 pt-4 pb-16 md:pb-24 text-center">
                    <p className="font-cormorant italic text-[2.4rem] md:text-5xl leading-tight">Questions? Call or WhatsApp</p>
                    <a href={business.phoneHref} onClick={() => trackCall('closing number')} className="mt-2 inline-block font-manrope text-xl font-semibold tracking-wide text-gold">88267 62234</a>
                    <div className="mt-6 flex flex-col sm:flex-row sm:justify-center items-center gap-x-8 gap-y-3 text-[14px]">
                        <a href={SNEH_INSTAGRAM} target="_blank" rel="noreferrer" className="min-h-11 inline-flex items-center text-ivory/75 hover:text-gold">@snehretreats</a>
                        <a href={UK_PDF} target="_blank" rel="noopener" onClick={() => trackPdf('closing')} className="min-h-11 inline-flex items-center gap-2 text-ivory/75 hover:text-gold">
                            <Download size={15} aria-hidden="true" /> Itinerary PDF
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}
