import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { UK_PATH, ukRetreat } from '../data/uttarakhandRetreat';
import { trackPixelCustom } from '../lib/metaPixel';

/** Next retreat: the whole card opens its page. The photo sits above the words so no text covers the people in it. */
export default function UpcomingRetreat({ className = '' }: { className?: string }) {
    const { cover, name, places, dates, length } = ukRetreat;
    return (
        <Link
            to={UK_PATH}
            onClick={() => trackPixelCustom('UpcomingRetreatTap', { content_name: 'Uttarakhand Retreat' })}
            className={`group block rounded-[1.75rem] overflow-hidden bg-forest text-ivory md:grid md:grid-cols-[1.25fr_1fr] shadow-[0_30px_60px_-36px_rgba(0,0,0,0.7)] ${className}`}
        >
            <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[26rem] overflow-hidden md:order-2">
                <img
                    src={cover.src}
                    srcSet={cover.srcSet}
                    sizes="(min-width: 768px) 560px, 100vw"
                    alt={cover.alt}
                    width="800"
                    height="520"
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover object-[50%_60%] transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
                />
                <span className="absolute left-4 top-4 rounded-full border border-gold/70 bg-forest/70 backdrop-blur px-3 py-1 font-manrope text-[10.5px] font-semibold uppercase tracking-[0.22em] text-gold">
                    Upcoming
                </span>
            </div>
            <div className="p-6 md:p-10 flex flex-col justify-center">
                <p className="font-cormorant font-medium text-[2.9rem] md:text-6xl leading-[0.95]">{name}</p>
                <p className="mt-3 font-cormorant italic text-[1.35rem] text-gold">{places}</p>
                <p className="mt-2 font-manrope text-[14px] text-ivory/80">{dates.replace(' to ', '–')} · {length}</p>
                <span className="mt-6 inline-flex min-h-11 items-center gap-2 self-start rounded-full bg-gold px-6 py-3 font-manrope text-[13.5px] font-semibold tracking-wide text-forest">
                    See the full itinerary <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
            </div>
        </Link>
    );
}
