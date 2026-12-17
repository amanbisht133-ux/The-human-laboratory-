import { ArrowUpRight } from 'lucide-react';
import { MOUNTAIN_WAITLIST_URL } from '../data/goaRetreat';
import { trackPixelEvent } from '../lib/metaPixel';

/** Next retreat: jungle photo with the words kept below the person in it. */
export default function UpcomingRetreat({ className = '' }: { className?: string }) {
    return (
        <div className={`relative rounded-[1.75rem] overflow-hidden bg-espresso text-white min-h-[35rem] md:min-h-[36rem] flex flex-col justify-end ${className}`}>
            <img
                src="/images/sneh/mountains.webp"
                alt="Standing on a rock in the jungle as morning light comes through the trees"
                width="1200"
                height="1600"
                loading="lazy"
                className="absolute inset-x-0 top-0 w-full h-[27.5rem] md:h-full object-cover object-bottom md:object-[50%_42%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso from-22% via-espresso/80 via-42% to-transparent to-60%"></div>
            <div className="relative p-6 md:p-10 flex flex-col md:flex-row md:items-end gap-5 md:gap-8">
                <div className="flex-1">
                    <p className="font-dm font-semibold text-sm text-white [text-shadow:0_1px_8px_rgba(28,24,19,0.9)]">Upcoming, dates soon</p>
                    <p className="mt-2 font-italiana text-5xl md:text-6xl leading-[0.95]">Into the Mountains</p>
                    <p className="mt-3 max-w-lg font-dm text-[15px] leading-relaxed text-white/85">
                        Training, yoga, treks and slow mountain evenings.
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
    );
}
