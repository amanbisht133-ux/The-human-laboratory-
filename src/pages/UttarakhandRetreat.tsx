import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Check, Download, MessageCircle, Phone, Plus, X } from 'lucide-react';
import ukMap from '../assets/uttarakhand-map.svg?raw';
import { business } from '../data/business';
import { SNEH_PATH, SNEH_RETREATS } from '../data/goaRetreat';
import { SNEH_INSTAGRAM, UK_PATH, UK_PDF, UK_WHATSAPP_URL, ukRetreat, ukStops, type UkPhoto } from '../data/uttarakhandRetreat';
import { usePageMeta } from '../hooks/usePageMeta';
import { useReveal } from '../hooks/useReveal';
import { trackPixelCustom, trackPixelEvent } from '../lib/metaPixel';
import imageSizes from '../data/imageSizes.json';

// Sneh Retreats: Uttarakhand Retreat page, built from the itinerary PDF.
// Phone first. No prices anywhere: pricing isn't decided yet, so the only way
// to book is WhatsApp or a call.

const FOREST = 'bg-[#1f3a32] text-[#f5eedf]';
const sizeOf = (src: string) => (imageSizes as Record<string, number[]>)[src] ?? [];

const trackWhatsApp = (where: string) => trackPixelEvent('Lead', { content_name: 'Uttarakhand Retreat WhatsApp', placement: where });
const trackCall = (where: string) => trackPixelEvent('Contact', { content_name: 'Uttarakhand Retreat Call', placement: where });
const trackPdf = (where: string) => trackPixelCustom('ItineraryDownload', { content_name: 'Uttarakhand Retreat PDF', placement: where });

function Label({ children, className = 'text-rust' }: { children: ReactNode; className?: string }) {
    return <p className={`brochure-label ${className}`}>{children}</p>;
}

function Heading({ kicker, children, light = false }: { kicker: string; children: ReactNode; light?: boolean }) {
    return (
        <div className="reveal">
            <Label className={light ? 'text-[#e9b98a]' : 'text-rust'}>{kicker}</Label>
            <h2 className="mt-3 font-italiana text-[2.6rem] md:text-6xl leading-[1.02]">{children}</h2>
        </div>
    );
}

function Img({ photo, sizes = '100vw', className = '', eager = false }: { photo: UkPhoto; sizes?: string; className?: string; eager?: boolean }) {
    const [w, h] = sizeOf(photo.src);
    return (
        <img
            src={photo.src}
            srcSet={photo.srcSet}
            sizes={sizes}
            alt={photo.alt}
            width={w}
            height={h}
            loading={eager ? 'eager' : 'lazy'}
            fetchPriority={eager ? 'high' : undefined}
            className={className}
        />
    );
}

function WhatsAppButton({ where, className = '' }: { where: string; className?: string }) {
    return (
        <a
            href={UK_WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            onClick={() => trackWhatsApp(where)}
            className={`btn-rust min-h-12 px-7 py-4 ${className}`}
        >
            <MessageCircle size={18} aria-hidden="true" /> Reserve on WhatsApp
        </a>
    );
}

function PdfButton({ where, className = '' }: { where: string; className?: string }) {
    return (
        <a
            href={UK_PDF}
            target="_blank"
            rel="noopener"
            onClick={() => trackPdf(where)}
            className={`inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full border px-7 py-3.5 font-dm text-[15px] font-semibold transition-colors ${className}`}
        >
            <Download size={18} aria-hidden="true" /> Download itinerary (PDF)
        </a>
    );
}

function CallButton({ where, className = '' }: { where: string; className?: string }) {
    return (
        <a
            href={business.phoneHref}
            onClick={() => trackCall(where)}
            className={`inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full border px-7 py-3.5 font-dm text-[15px] font-semibold transition-colors ${className}`}
        >
            <Phone size={18} aria-hidden="true" /> Call 88267 62234
        </a>
    );
}

function DayAccordion({ day, index }: { day: (typeof ukRetreat.days)[number]; index: number }) {
    const [open, setOpen] = useState(false);
    const tracked = useRef(false);
    const toggle = () => {
        if (!open && !tracked.current) {
            tracked.current = true;
            trackPixelCustom('ItineraryDayOpen', { content_name: 'Uttarakhand Retreat', day: index + 1 });
        }
        setOpen(!open);
    };
    const panelId = `day-${index + 1}`;
    return (
        <div className="border-b border-espresso/15">
            <button onClick={toggle} aria-expanded={open} aria-controls={panelId} className="w-full min-h-16 flex items-center gap-4 py-5 text-left group">
                <div className="flex-1 min-w-0">
                    <Label>{day.label}</Label>
                    <p className="mt-1.5 font-italiana text-[2rem] md:text-4xl leading-tight group-hover:text-rust transition-colors">{day.title}</p>
                </div>
                <span className={`size-11 shrink-0 rounded-full flex items-center justify-center transition-all duration-300 ${open ? 'bg-rust text-white rotate-45' : 'border border-espresso/25 text-rust'}`}>
                    <Plus size={18} aria-hidden="true" />
                </span>
            </button>
            <div id={panelId} className={`grid transition-[grid-template-rows] duration-500 ease-out ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                <div className="overflow-hidden">
                    <div className="pb-8 md:grid md:grid-cols-[1.1fr_1fr] md:gap-10">
                        <div className="overflow-hidden rounded-2xl aspect-[16/10] md:aspect-auto md:h-full">
                            <Img photo={day.photo} sizes="(min-width: 768px) 520px, 100vw" className="h-full w-full object-cover" />
                        </div>
                        <ol className="mt-5 md:mt-0">
                            {day.schedule.map(([time, what]) => (
                                <li key={time + what} className="grid grid-cols-[5.6rem_1fr] gap-3 border-b border-espresso/10 py-3 text-[15px] leading-snug">
                                    <span className="font-semibold text-[#3d6b7a] tabular-nums">{time}</span>
                                    <span>{what}</span>
                                </li>
                            ))}
                        </ol>
                    </div>
                </div>
            </div>
        </div>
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

    const r = ukRetreat;

    return (
        <div className="bg-sand text-espresso font-dm overflow-x-hidden pb-24 md:pb-0">
            {stop && (
                <div className="fixed inset-0 z-[200] flex items-end sm:items-center justify-center" role="dialog" aria-modal="true" aria-labelledby="stop-title">
                    <div className="absolute inset-0 bg-espresso/70" onClick={() => setStopKey(null)}></div>
                    <div className="relative w-full sm:max-w-md max-h-[88svh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-sand text-espresso shadow-2xl">
                        <button
                            onClick={() => setStopKey(null)}
                            aria-label="Close"
                            autoFocus
                            className="absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-espresso/80 text-white"
                        >
                            <X size={20} />
                        </button>
                        {stop.image ? (
                            <img src={stop.image} alt="" className="h-52 w-full object-cover" />
                        ) : (
                            <div className="h-24 w-full bg-[#1f3a32]"></div>
                        )}
                        <div className="p-6 pb-8">
                            <Label>{stop.day} · {stop.time}</Label>
                            <h3 id="stop-title" className="mt-2 font-italiana text-4xl leading-tight">{stop.title}</h3>
                            <p className="mt-4 text-base leading-relaxed text-espresso/85">{stop.what}</p>
                            <ul className="mt-5 space-y-2">
                                {stop.points.map(pt => (
                                    <li key={pt} className="flex gap-2.5 text-[15px] leading-snug">
                                        <span aria-hidden="true" className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-rust"></span>
                                        <span>{pt}</span>
                                    </li>
                                ))}
                            </ul>
                            <p className="mt-5 rounded-xl bg-white/70 border border-espresso/10 px-4 py-3 text-sm leading-relaxed">
                                <span className="font-bold text-rust">Good to know: </span>{stop.note}
                            </p>
                            <button onClick={() => setStopKey(null)} className="btn-rust mt-6 w-full justify-center min-h-12 px-7 py-3.5">Back to the map</button>
                        </div>
                    </div>
                </div>
            )}

            <Link to={SNEH_PATH} className="block bg-espresso text-white px-4 py-3 text-center hover:bg-rust transition-colors">
                <span className="brochure-label !tracking-[0.22em]">← {SNEH_RETREATS} · See all retreats</span>
            </Link>

            {/* Hero: photo first, words below it, so nothing sits on the people in the raft */}
            <section ref={heroRef} className="md:grid md:grid-cols-[1fr_1.15fr] md:items-stretch">
                <div className="md:order-2 relative aspect-[4/3] md:aspect-auto md:min-h-[38rem] overflow-hidden">
                    <Img photo={r.cover} eager sizes="(min-width: 768px) 55vw, 100vw" className="absolute inset-0 h-full w-full object-cover object-[50%_60%]" />
                </div>
                <div className={`${FOREST} px-6 pt-8 pb-10 md:px-12 md:py-16 flex flex-col justify-center`}>
                    <div className="flex items-center gap-2">
                        <span className="rounded-full bg-[#e9b98a] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#1f3a32]">Upcoming</span>
                        <span className="text-sm text-[#f5eedf]/75">{SNEH_RETREATS}</span>
                    </div>
                    <h1 className="mt-4 font-italiana text-[3.4rem] md:text-7xl leading-[0.95]">{r.name}</h1>
                    <p className="mt-3 text-base md:text-lg text-[#e9b98a]">{r.places}</p>
                    <p className="mt-4 text-[15px] md:text-base leading-relaxed text-[#f5eedf]/90">
                        {r.dates}
                        <br />
                        {r.length}
                    </p>
                    <div className="mt-8 flex flex-col sm:flex-row gap-3">
                        <WhatsAppButton where="hero" />
                        <PdfButton where="hero" className="border-[#f5eedf]/50 text-[#f5eedf] hover:bg-[#f5eedf] hover:text-[#1f3a32]" />
                    </div>
                </div>
            </section>

            {/* Welcome note */}
            <section className="px-6 py-14 md:py-24">
                <div className="max-w-5xl mx-auto md:grid md:grid-cols-2 md:gap-14 md:items-center">
                    <div className="reveal">
                        <h2 className="font-italiana text-[2.6rem] md:text-6xl leading-[1.02]">{r.welcome.title}</h2>
                        <div className="mt-5 space-y-3 text-[17px] leading-relaxed text-espresso/85">
                            {r.welcome.lines.map(line => <p key={line}>{line}</p>)}
                        </div>
                        <p className="mt-5 font-semibold text-rust">{r.welcome.signature}</p>
                    </div>
                    <figure className="mt-9 md:mt-0 reveal">
                        <div className="overflow-hidden rounded-2xl">
                            <Img photo={r.welcome.photo} sizes="(min-width: 768px) 480px, 100vw" className="w-full h-auto" />
                        </div>
                        <figcaption className="mt-2 text-xs text-taupe">{r.welcome.photo.caption}</figcaption>
                    </figure>
                </div>
            </section>

            {/* Illustrated route map (src/assets/uttarakhand-map.svg, generated); each stop opens a pop-up */}
            <section className="px-6 pb-14 md:pb-24" id="six-days" aria-label="The 6 days at a glance">
                <div className="max-w-5xl mx-auto">
                    <Heading kicker="Rishikesh · Mussoorie · Dehradun">The 6 days at a glance</Heading>
                    <p className="mt-4 text-[15px] text-espresso/75 reveal">
                        Tap <span className="inline-block rounded-full bg-rust px-2.5 py-0.5 text-white text-xs font-bold align-middle">See details ›</span> on any stop to see what it is.
                    </p>
                    <div
                        className="mt-6 -mx-6 sm:mx-auto max-w-md reveal"
                        onClick={e => openStop(stopFromEvent(e.target))}
                        onKeyDown={e => {
                            if (e.key !== 'Enter' && e.key !== ' ') return;
                            const k = stopFromEvent(e.target);
                            if (k) { e.preventDefault(); openStop(k); }
                        }}
                        dangerouslySetInnerHTML={{ __html: ukMap }}
                    />
                    <div className="mt-4 text-center">
                        <button
                            onClick={() => document.getElementById('day-by-day')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                            className="btn-rust min-h-12 px-7 py-3.5"
                        >
                            See full timings
                        </button>
                    </div>
                </div>
            </section>

            {/* Day by day */}
            <section className="px-6 pb-14 md:pb-24 scroll-mt-20" id="day-by-day">
                <div className="max-w-5xl mx-auto">
                    <Heading kicker="Tap a day to open it">Day by day</Heading>
                    <div className="mt-6 border-t border-espresso/15">
                        {r.days.map((day, i) => <DayAccordion key={day.label} day={day} index={i} />)}
                    </div>
                </div>
            </section>

            {/* Daily practice */}
            <section className={`${FOREST} px-4 md:px-6 py-14 md:py-24`}>
                <div className="max-w-5xl mx-auto">
                    <div className="px-2 md:px-0">
                        <Heading kicker="Every day" light>Your daily practice</Heading>
                    </div>
                    <ul className="mt-8 grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-5">
                        {r.practice.map(p => {
                            const [w, h] = sizeOf(p.src);
                            return (
                                <li key={p.title} className="overflow-hidden rounded-2xl bg-[#f5eedf] text-espresso reveal">
                                    <img src={p.src} alt={p.title} width={w} height={h} loading="lazy" className="aspect-[3/2] w-full object-cover" />
                                    <div className="p-3.5 md:p-5">
                                        <p className="font-semibold text-[15px] md:text-lg leading-tight">{p.title}</p>
                                        <p className="mt-1 text-[13px] md:text-sm leading-snug text-taupe">{p.text}</p>
                                    </div>
                                </li>
                            );
                        })}
                    </ul>
                    <p className="mt-5 px-2 md:px-0 text-xs text-[#f5eedf]/65">{r.practiceNote}</p>
                </div>
            </section>

            {/* Included / not included */}
            <section className="px-6 py-14 md:py-24">
                <div className="max-w-5xl mx-auto md:grid md:grid-cols-[1.4fr_1fr] md:gap-14">
                    <div className="reveal">
                        <h2 className="font-italiana text-[2.6rem] md:text-5xl leading-tight">What&rsquo;s included</h2>
                        <ul className="mt-6 space-y-3">
                            {r.included.map(item => (
                                <li key={item} className="flex gap-3 text-[15px] leading-snug">
                                    <span className="mt-0.5 size-5 shrink-0 rounded-full bg-[#2f6b4f] text-white flex items-center justify-center"><Check size={13} strokeWidth={3} aria-hidden="true" /></span>
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="mt-12 md:mt-0 reveal">
                        <h2 className="font-italiana text-[2.6rem] md:text-5xl leading-tight">Not included</h2>
                        <ul className="mt-6 space-y-3">
                            {r.notIncluded.map(item => (
                                <li key={item} className="flex gap-3 text-[15px] leading-snug">
                                    <span className="mt-0.5 size-5 shrink-0 rounded-full bg-[#a8763e] text-white flex items-center justify-center"><X size={13} strokeWidth={3} aria-hidden="true" /></span>
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {/* Before you go */}
            <section className="px-4 md:px-6 pb-14 md:pb-24">
                <div className="max-w-5xl mx-auto">
                    <div className="px-2 md:px-0"><Heading kicker="Get ready">Before you go</Heading></div>
                    <div className="mt-8 grid gap-4 md:grid-cols-2 md:gap-6">
                        <div className="rounded-2xl bg-white p-6 md:p-8 border border-espresso/10 reveal">
                            <p className="font-semibold text-lg">What to pack</p>
                            <ul className="mt-4 space-y-2.5">
                                {r.pack.map(item => (
                                    <li key={item} className="flex gap-2.5 text-[15px] leading-snug">
                                        <span aria-hidden="true" className="mt-[0.5rem] size-1.5 shrink-0 rounded-full bg-rust"></span>
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className={`rounded-2xl p-6 md:p-8 ${FOREST} reveal`}>
                            <p className="font-semibold text-lg text-[#e9b98a]">Good to know</p>
                            <ul className="mt-4 space-y-3">
                                {r.goodToKnow.map(item => (
                                    <li key={item} className="flex gap-2.5 text-[15px] leading-relaxed">
                                        <span aria-hidden="true" className="mt-[0.6rem] size-1.5 shrink-0 rounded-full bg-[#e9b98a]"></span>
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Closing call to action: photo on top, words below it */}
            <section className="bg-[#0f1a24] text-white">
                <div className="relative aspect-[16/10] md:aspect-[21/8] overflow-hidden">
                    <Img photo={r.closingPhoto} className="absolute inset-0 h-full w-full object-cover" />
                    <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#0f1a24] to-transparent"></div>
                </div>
                <div className="px-6 pt-4 pb-16 md:pb-24 text-center">
                    <p className="font-italiana text-[2.4rem] md:text-5xl leading-tight">Questions? Call or WhatsApp</p>
                    <a href={business.phoneHref} onClick={() => trackCall('closing number')} className="mt-2 inline-block text-2xl font-semibold text-[#e9b98a]">88267 62234</a>
                    <div className="mt-8 flex flex-col sm:flex-row sm:justify-center gap-3 max-w-md sm:max-w-none mx-auto">
                        <WhatsAppButton where="closing" />
                        <CallButton where="closing" className="border-white/40 text-white hover:bg-white hover:text-[#0f1a24]" />
                    </div>
                    <div className="mt-6 flex flex-col sm:flex-row sm:justify-center items-center gap-x-8 gap-y-3 text-[15px]">
                        <a href={SNEH_INSTAGRAM} target="_blank" rel="noreferrer" className="min-h-11 inline-flex items-center text-white/80 hover:text-white underline-offset-4 hover:underline">@snehretreats</a>
                        <a href={UK_PDF} target="_blank" rel="noopener" onClick={() => trackPdf('closing')} className="min-h-11 inline-flex items-center gap-2 text-white/80 hover:text-white underline-offset-4 hover:underline">
                            <Download size={16} aria-hidden="true" /> Itinerary PDF
                        </a>
                    </div>
                </div>
            </section>

            {/* Sticky phone bar, shown after the hero */}
            <div
                className={`md:hidden fixed inset-x-0 bottom-0 z-50 border-t border-espresso/10 bg-sand/95 backdrop-blur px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-transform duration-300 ${showBar ? 'translate-y-0' : 'translate-y-full'}`}
                aria-hidden={!showBar}
            >
                <div className="flex gap-2.5">
                    <a
                        href={UK_WHATSAPP_URL}
                        target="_blank"
                        rel="noreferrer"
                        tabIndex={showBar ? 0 : -1}
                        onClick={() => trackWhatsApp('sticky bar')}
                        className="btn-rust flex-1 min-h-12 px-4 py-3"
                    >
                        <MessageCircle size={18} aria-hidden="true" /> Reserve on WhatsApp
                    </a>
                    <a
                        href={business.phoneHref}
                        tabIndex={showBar ? 0 : -1}
                        onClick={() => trackCall('sticky bar')}
                        aria-label="Call 88267 62234"
                        className="size-12 shrink-0 rounded-full border border-espresso/20 flex items-center justify-center text-rust"
                    >
                        <Phone size={20} aria-hidden="true" />
                    </a>
                </div>
            </div>
        </div>
    );
}
