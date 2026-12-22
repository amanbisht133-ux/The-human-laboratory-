import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Download, MessageCircle, Phone, X } from 'lucide-react';
import ukMap from '../assets/uttarakhand-map.svg?raw';
import RegistrationModal from '../components/RegistrationModal';
import { business } from '../data/business';
import { SNEH_PATH, SNEH_RETREATS } from '../data/goaRetreat';
import { SNEH_INSTAGRAM, UK_PATH, UK_PDF, UK_WHATSAPP_URL, ukPricing, ukRetreat, ukStops, type UkPhoto } from '../data/uttarakhandRetreat';
import { usePageMeta } from '../hooks/usePageMeta';
import { useReveal } from '../hooks/useReveal';
import { trackPixelCustom, trackPixelEvent } from '../lib/metaPixel';
import imageSizes from '../data/imageSizes.json';

// Sneh Retreats: Uttarakhand Retreat page, built from the itinerary PDF.
// Look: warm ivory and deep forest green, thin gold accents, Cormorant Garamond
// headings with Manrope text. Phone first. "Register" opens the Tally form in a
// pop-up on this page; WhatsApp is the second option under it.

const sizeOf = (src: string) => (imageSizes as Record<string, number[]>)[src] ?? [];

const trackWhatsApp = (where: string) => trackPixelEvent('Lead', { content_name: 'Uttarakhand Retreat WhatsApp', placement: where });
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

const BTN = 'inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-7 py-3.5 font-manrope text-[14px] font-semibold tracking-wide transition-colors';

/** Main button: opens the registration form on this page. */
function RegisterButton({ onClick, light = false, className = '' }: { onClick: () => void; light?: boolean; className?: string }) {
    return (
        <button type="button" onClick={onClick} className={`${BTN} ${light ? 'bg-gold text-forest hover:bg-ivory' : 'bg-forest text-ivory hover:bg-forest-soft'} ${className}`}>
            Register <ArrowRight size={17} aria-hidden="true" />
        </button>
    );
}

/** Second option, always placed under Register on a dark background. */
function WhatsAppButton({ where, className = '' }: { where: string; className?: string }) {
    return (
        <a
            href={UK_WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            onClick={() => trackWhatsApp(where)}
            className={`${BTN} border border-ivory/35 text-ivory hover:border-gold hover:text-gold ${className}`}
        >
            <MessageCircle size={17} aria-hidden="true" /> Register on WhatsApp
        </a>
    );
}

/** Register with WhatsApp under it. */
function RegisterActions({ where, onRegister, className = '' }: { where: string; onRegister: (where: string) => void; className?: string }) {
    return (
        <div className={`flex w-full max-w-sm flex-col gap-3 ${className}`}>
            <RegisterButton light onClick={() => onRegister(where)} />
            <WhatsAppButton where={where} />
        </div>
    );
}

const inr = (n: number) => '₹' + n.toLocaleString('en-IN');

/* Price, early-bird offer and an instalment picker with a progress line. */
function PriceBlock({ onRegister }: { onRegister: (where: string) => void }) {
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
                <RegisterActions where="price" onRegister={onRegister} className="mt-8" />
            </div>
        </section>
    );
}

export default function UttarakhandRetreat() {
    usePageMeta(UK_PATH);
    useReveal();

    // Sticky phone bar appears once the hero buttons have scrolled away.
    const heroRef = useRef<HTMLElement>(null);
    const [showBar, setShowBar] = useState(false);
    useEffect(() => {
        const el = heroRef.current;
        if (!el) return;
        const observer = new IntersectionObserver(([entry]) => setShowBar(!entry.isIntersecting), { threshold: 0 });
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    // Map stop whose pop-up is open (key from data-stop in the SVG), or null
    const [stopKey, setStopKey] = useState<string | null>(null);
    const stop = stopKey ? ukStops[stopKey] : null;
    useEffect(() => {
        if (!stopKey) return;
        const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setStopKey(null); };
        document.addEventListener('keydown', onKey);
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.style.overflow = '';
        };
    }, [stopKey]);
    const stopFromEvent = (target: EventTarget) => (target as Element).closest?.('[data-stop]')?.getAttribute('data-stop') ?? null;
    const openStop = (key: string | null) => {
        if (!key) return;
        trackPixelCustom('RetreatMapStop', { content_name: 'Uttarakhand Retreat', stop: key });
        setStopKey(key);
    };

    // Registration form pop-up
    const [formOpen, setFormOpen] = useState(false);
    const openForm = (where: string) => {
        trackPixelCustom('RegisterOpen', { content_name: 'Uttarakhand Retreat', placement: where });
        setFormOpen(true);
    };

    const r = ukRetreat;

    return (
        <div className="bg-ivory text-ink-soft font-manrope overflow-x-hidden pb-24 md:pb-0">
            {formOpen && <RegistrationModal onClose={() => setFormOpen(false)} />}
            {stop && (
                <div className="fixed inset-0 z-[200] flex items-end sm:items-center justify-center" role="dialog" aria-modal="true" aria-labelledby="stop-title">
                    <div className="absolute inset-0 bg-forest/75 backdrop-blur-sm" onClick={() => setStopKey(null)}></div>
                    <div className="relative w-full sm:max-w-md max-h-[88svh] overflow-y-auto rounded-t-[1.75rem] sm:rounded-[1.75rem] bg-ivory shadow-2xl">
                        <button
                            onClick={() => setStopKey(null)}
                            aria-label="Close"
                            autoFocus
                            className="absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-forest/85 text-ivory"
                        >
                            <X size={19} />
                        </button>
                        {stop.image ? (
                            <img src={stop.image} alt="" className="h-56 w-full object-cover" />
                        ) : (
                            <div className="h-20 w-full bg-forest"></div>
                        )}
                        <div className="p-6 pb-8">
                            <Kicker>{stop.day} · {stop.time}</Kicker>
                            <h3 id="stop-title" className="mt-2 font-cormorant font-medium text-[2.3rem] leading-[1.05] text-forest">{stop.title}</h3>
                            <p className="mt-4 text-[15px] leading-relaxed text-ink-soft/85">{stop.what}</p>
                            <ul className="mt-5 space-y-2.5 border-t border-forest/10 pt-5">
                                {stop.points.map(pt => (
                                    <li key={pt} className="flex gap-3 text-[14.5px] leading-snug">
                                        <span aria-hidden="true" className="mt-[0.5rem] h-px w-3 shrink-0 bg-gold-deep"></span>
                                        <span>{pt}</span>
                                    </li>
                                ))}
                            </ul>
                            <p className="mt-5 rounded-2xl bg-ivory-deep/70 px-4 py-3 text-[13.5px] leading-relaxed">
                                <span className="font-semibold text-gold-deep">Good to know · </span>{stop.note}
                            </p>
                            <button onClick={() => setStopKey(null)} className={`${BTN} mt-6 w-full bg-forest text-ivory`}>Back to the map</button>
                        </div>
                    </div>
                </div>
            )}

            <Link to={SNEH_PATH} className="block bg-forest text-ivory/85 px-4 py-3 text-center hover:text-gold transition-colors">
                <span className="font-manrope text-[11px] font-semibold uppercase tracking-[0.24em]">← {SNEH_RETREATS} · All retreats</span>
            </Link>

            {/* Hero: photo first, words below it, so nothing sits on the people in the raft */}
            <section ref={heroRef} className="md:grid md:grid-cols-[1fr_1.15fr] md:items-stretch">
                <div className="md:order-2 relative aspect-[4/3] md:aspect-auto md:min-h-[40rem] overflow-hidden">
                    <Img photo={r.cover} eager sizes="(min-width: 768px) 55vw, 100vw" className="absolute inset-0 h-full w-full object-cover object-[45%_55%]" />
                </div>
                <div className="bg-forest text-ivory px-6 pt-9 pb-11 md:px-14 md:py-16 flex flex-col justify-center">
                    <div className="flex items-center gap-3">
                        <span className="rounded-full border border-gold/60 px-3 py-1 font-manrope text-[10.5px] font-semibold uppercase tracking-[0.22em] text-gold">Upcoming</span>
                        <span className="font-manrope text-[13px] text-ivory/65">{SNEH_RETREATS}</span>
                    </div>
                    <h1 className="mt-5 font-cormorant font-medium text-[3.6rem] md:text-[5.2rem] leading-[0.95]">{r.name}</h1>
                    <p className="mt-4 font-cormorant italic text-[1.45rem] md:text-2xl text-gold">{r.places}</p>
                    <div className="mt-6 flex items-center gap-4 font-manrope text-[14px] text-ivory/85">
                        <span>{r.dates}</span>
                        <span aria-hidden="true" className="h-4 w-px bg-ivory/30"></span>
                        <span>{r.length}</span>
                    </div>
                    <RegisterActions where="hero" onRegister={openForm} className="mt-9" />
                    <a
                        href={UK_PDF}
                        target="_blank"
                        rel="noopener"
                        onClick={() => trackPdf('hero')}
                        className="mt-3 inline-flex min-h-11 max-w-sm items-center justify-center gap-2 font-manrope text-[13.5px] text-ivory/75 hover:text-gold"
                    >
                        <Download size={15} aria-hidden="true" /> Download itinerary (PDF)
                    </a>
                </div>
            </section>

            {/* Welcome note */}
            <section className="px-6 py-16 md:py-28">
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

            {/* Route map (src/assets/uttarakhand-map.svg, generated); each stop opens a pop-up */}
            <section className="bg-forest text-ivory px-6 pt-16 pb-14 md:pt-24 md:pb-20" id="six-days" aria-label="The 6 days at a glance">
                <div className="max-w-5xl mx-auto">
                    <Heading kicker="Rishikesh · Mussoorie · Dehradun" light center>The journey</Heading>
                    <p className="mt-4 text-center font-manrope text-[14px] text-ivory/65 reveal">Tap any stop to see what it is.</p>
                    <div
                        className="mt-8 -mx-6 sm:mx-auto max-w-md reveal"
                        onClick={e => openStop(stopFromEvent(e.target))}
                        onKeyDown={e => {
                            if (e.key !== 'Enter' && e.key !== ' ') return;
                            const k = stopFromEvent(e.target);
                            if (k) { e.preventDefault(); openStop(k); }
                        }}
                        dangerouslySetInnerHTML={{ __html: ukMap }}
                    />
                </div>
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

            <PriceBlock onRegister={openForm} />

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
                    <RegisterActions where="closing" onRegister={openForm} className="mt-8 mx-auto" />
                    <div className="mt-6 flex flex-col sm:flex-row sm:justify-center items-center gap-x-8 gap-y-3 text-[14px]">
                        <a href={SNEH_INSTAGRAM} target="_blank" rel="noreferrer" className="min-h-11 inline-flex items-center text-ivory/75 hover:text-gold">@snehretreats</a>
                        <a href={UK_PDF} target="_blank" rel="noopener" onClick={() => trackPdf('closing')} className="min-h-11 inline-flex items-center gap-2 text-ivory/75 hover:text-gold">
                            <Download size={15} aria-hidden="true" /> Itinerary PDF
                        </a>
                    </div>
                </div>
            </section>

            {/* Sticky phone bar, shown after the hero */}
            <div
                className={`md:hidden fixed inset-x-0 bottom-0 z-50 border-t border-forest/10 bg-ivory/95 backdrop-blur px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-transform duration-300 ${showBar ? 'translate-y-0' : 'translate-y-full'}`}
                aria-hidden={!showBar}
            >
                <div className="flex gap-2.5">
                    <button
                        type="button"
                        tabIndex={showBar ? 0 : -1}
                        onClick={() => openForm('sticky bar')}
                        className={`${BTN} flex-1 bg-forest text-ivory px-4`}
                    >
                        Register <ArrowRight size={17} aria-hidden="true" />
                    </button>
                    <a
                        href={UK_WHATSAPP_URL}
                        target="_blank"
                        rel="noreferrer"
                        tabIndex={showBar ? 0 : -1}
                        onClick={() => trackWhatsApp('sticky bar')}
                        aria-label="Register on WhatsApp"
                        className="size-12 shrink-0 rounded-full border border-forest/25 flex items-center justify-center text-forest"
                    >
                        <MessageCircle size={19} aria-hidden="true" />
                    </a>
                    <a
                        href={business.phoneHref}
                        tabIndex={showBar ? 0 : -1}
                        onClick={() => trackCall('sticky bar')}
                        aria-label="Call 88267 62234"
                        className="size-12 shrink-0 rounded-full border border-forest/25 flex items-center justify-center text-forest"
                    >
                        <Phone size={19} aria-hidden="true" />
                    </a>
                </div>
            </div>
        </div>
    );
}
