import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { retreat, RETREAT_PATH, retreatSrcSet } from '../data/goaRetreat';

/** Small closed box for a past retreat. Everything about it (photos, facilitators, schedule) opens on its own page. */
export default function RetreatBox({ className = '' }: { className?: string }) {
    return (
        <Link
            to={RETREAT_PATH}
            className={`group flex items-stretch rounded-2xl overflow-hidden bg-white text-espresso border border-espresso/10 shadow-[0_24px_50px_-32px_rgba(28,24,19,0.6)] ${className}`}
        >
            <div className="relative w-[38%] max-w-64 shrink-0 min-h-40 md:min-h-48 overflow-hidden">
                <img
                    src="/images/goa/retreat-2026/beach-group.webp"
                    srcSet={retreatSrcSet('/images/goa/retreat-2026/beach-group.webp')}
                    sizes="260px"
                    alt="Strength & Stillness retreat group on the beach in Goa"
                    width="1200"
                    height="1600"
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover object-[50%_56%] scale-[1.35] origin-[50%_56%] transition-transform duration-[1.2s] ease-out group-hover:scale-[1.42]"
                />
            </div>
            <div className="flex-1 min-w-0 p-4 md:p-7 flex flex-col justify-center">
                <p className="font-dm font-semibold text-[13px] md:text-sm text-rust">Goa, {retreat.dates}</p>
                <p className="mt-1.5 font-italiana text-[1.7rem] md:text-4xl leading-[1.05]">Strength &amp; Stillness</p>
                <span className="mt-3 inline-flex items-center gap-2 font-dm font-semibold text-sm">
                    See the full retreat <ArrowRight size={16} className="text-rust transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
            </div>
        </Link>
    );
}
