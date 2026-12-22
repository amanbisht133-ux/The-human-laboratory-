import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, X } from 'lucide-react';
import { ukPlaces, ukStops } from '../data/uttarakhandRetreat';
import { trackPixelCustom } from '../lib/metaPixel';

// The whole trip on one phone screen: four places on an illustrated map (not to
// scale, but the places sit roughly where they do in real life). Tapping a place
// opens a sheet with everything that happens there.

export default function UttarakhandMap() {
    const [open, setOpen] = useState<number | null>(null);
    const place = open === null ? null : ukPlaces[open];
    const isOpen = open !== null;
    const sheetRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!isOpen) return;
        const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(null); };
        document.addEventListener('keydown', onKey);
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.style.overflow = '';
        };
    }, [isOpen]);
    useEffect(() => { sheetRef.current?.scrollTo(0, 0); }, [open]);

    const show = (i: number) => {
        trackPixelCustom('RetreatMapStop', { content_name: 'Uttarakhand Retreat', stop: ukPlaces[i].name });
        setOpen(i);
    };

    return (
        <>
            <div className="relative mx-auto aspect-[390/430] w-full max-w-[27rem]">
                <svg viewBox="0 0 390 430" className="absolute inset-0 h-full w-full min-[28rem]:[mask-image:linear-gradient(to_right,transparent,#000_14%,#000_86%,transparent)]" fill="none" aria-hidden="true">
                    {/* Himalayan ridges */}
                    <path d="M0 66 L42 26 L70 48 L112 8 L150 44 L186 20 L232 58 L276 30 L322 66 L356 44 L390 70 V170 H0Z" fill="#1e4038" opacity=".55" />
                    <path d="M0 112 L52 74 L96 104 L150 66 L208 110 L262 80 L318 118 L390 88 V190 H0Z" fill="#1e4038" opacity=".5" />
                    <path d="M0 66 L42 26 L70 48 L112 8 L150 44 L186 20 L232 58 L276 30 L322 66 L356 44 L390 70" stroke="#c9a46a" strokeOpacity=".3" />
                    <rect y="120" width="390" height="70" fill="url(#uk-fade)" />
                    {/* The Ganga */}
                    <path d="M392 128 C338 168 386 262 304 298 C244 322 208 376 196 432" stroke="#7fb3a6" strokeOpacity=".2" strokeWidth="18" />
                    <path d="M392 128 C338 168 386 262 304 298 C244 322 208 376 196 432" stroke="#a9d0c4" strokeOpacity=".35" strokeWidth="1" />
                    {/* Our road */}
                    <path
                        d="M122 376 C160 392 196 384 236 350 C214 290 232 226 300 186 C300 74 214 12 84 84 C64 130 104 176 84 222 C8 246 14 356 122 376"
                        stroke="#c9a46a" strokeOpacity=".85" strokeWidth="1.6" strokeDasharray="1 7" strokeLinecap="round"
                    />
                    <circle cx="122" cy="376" r="5" fill="#14302a" stroke="#c9a46a" strokeWidth="1.5" />
                    <defs>
                        <linearGradient id="uk-fade" x1="0" y1="0" x2="0" y2="1">
                            <stop stopColor="#14302a" stopOpacity="0" />
                            <stop offset="1" stopColor="#14302a" />
                        </linearGradient>
                    </defs>
                </svg>

                <p className="absolute left-[31.3%] top-[90%] -translate-x-1/2 whitespace-nowrap text-center font-manrope text-[10.5px] leading-tight text-ivory/60">
                    Dehradun airport<br />start and end
                </p>

                {ukPlaces.map((p, i) => (
                    <button
                        key={p.name}
                        type="button"
                        onClick={() => show(i)}
                        aria-label={`${p.name}, ${p.days}: see what we do here`}
                        style={{ left: `${(p.x / 390) * 100}%`, top: `${(p.y / 430) * 100}%` }}
                        className="group absolute h-[4.5rem] w-[4.5rem] -translate-x-1/2 -translate-y-1/2 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                    >
                        <span aria-hidden="true" className="place-glow absolute -inset-3 rounded-full" style={{ animationDelay: `${i * 0.35}s` }}></span>
                        <span className="relative block h-full w-full rounded-full border border-gold/70 bg-forest p-1 transition-transform duration-300 group-hover:scale-105 group-active:scale-95">
                            <img src={p.thumb} alt="" loading="lazy" className="h-full w-full rounded-full object-cover" />
                        </span>
                        <span className="absolute -left-0.5 -top-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-gold font-manrope text-[11px] font-bold text-forest">{i + 1}</span>
                        <span className={`absolute whitespace-nowrap ${p.label === 'right' ? 'left-full top-1/2 -translate-y-1/2 pl-3 text-left' : 'left-1/2 top-full -translate-x-1/2 pt-1.5 text-center'}`}>
                            <span className="block font-cormorant text-[1.45rem] font-medium leading-none text-ivory">{p.name}</span>
                            <span className="mt-1 block font-manrope text-[11px] font-semibold text-gold">{p.days}</span>
                        </span>
                    </button>
                ))}
            </div>

            {place && open !== null && (
                <div className="fixed inset-0 z-[200] flex items-end justify-center sm:items-center" role="dialog" aria-modal="true" aria-labelledby="place-title">
                    <div className="absolute inset-0 bg-forest/75 backdrop-blur-sm" onClick={() => setOpen(null)}></div>
                    <div className="relative w-full overflow-hidden rounded-t-[1.75rem] bg-ivory text-ink-soft shadow-2xl sm:max-w-md sm:rounded-[1.75rem]">
                        <button
                            type="button"
                            onClick={() => setOpen(null)}
                            aria-label="Close"
                            autoFocus
                            className="absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-forest/85 text-ivory"
                        >
                            <X size={19} />
                        </button>
                        <div ref={sheetRef} className="max-h-[86svh] overflow-y-auto overscroll-contain">
                            <img key={place.image} src={place.image} alt="" className="h-44 w-full object-cover" />
                            <div className="px-6 pb-7 pt-5">
                                <p className="font-manrope text-[12px] font-semibold text-gold-deep">{place.days} · {place.nights}</p>
                                <h3 id="place-title" className="mt-1 font-cormorant text-[2.3rem] font-medium leading-none text-forest">{place.name}</h3>
                                <p className="mt-3 text-[14.5px] leading-relaxed text-ink-soft/85">{place.intro}</p>
                                <div className="mt-4 border-t border-forest/10">
                                    {place.stops.map(key => {
                                        const s = ukStops[key];
                                        return (
                                            <details key={key} name="place-stops" className="group/stop border-b border-forest/10">
                                                <summary className="flex min-h-14 cursor-pointer list-none items-center gap-3 py-2.5 [&::-webkit-details-marker]:hidden">
                                                    <span className="min-w-0 flex-1">
                                                        <span className="block text-[15px] font-semibold leading-snug text-forest">{s.title}</span>
                                                        <span className="mt-0.5 block text-[12px] text-ink-soft/60">{s.day.split(' · ')[0]}, {s.time}</span>
                                                    </span>
                                                    <ChevronDown size={18} aria-hidden="true" className="shrink-0 text-gold-deep transition-transform group-open/stop:rotate-180" />
                                                </summary>
                                                <div className="pb-5">
                                                    {s.image && s.image !== place.image && <img src={s.image} alt="" loading="lazy" className="mb-3 h-36 w-full rounded-xl object-cover" />}
                                                    <p className="text-[14px] leading-relaxed text-ink-soft/85">{s.what}</p>
                                                    <p className="mt-2.5 text-[13px] leading-relaxed text-gold-deep">{s.note}</p>
                                                </div>
                                            </details>
                                        );
                                    })}
                                </div>
                                <button
                                    type="button"
                                    onClick={() => (open < ukPlaces.length - 1 ? show(open + 1) : setOpen(null))}
                                    className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-full bg-forest px-7 font-manrope text-[14px] font-semibold text-ivory"
                                >
                                    {open < ukPlaces.length - 1 ? <>Next: {ukPlaces[open + 1].name} <ArrowRight size={16} aria-hidden="true" /></> : 'Back to the map'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
