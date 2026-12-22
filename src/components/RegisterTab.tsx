import { useEffect, useRef, useState, type RefObject } from 'react';
import { ArrowRight, Download, MessageCircle, Phone, X } from 'lucide-react';
import { business } from '../data/business';
import { UK_PDF, UK_WHATSAPP_URL, ukRetreat } from '../data/uttarakhandRetreat';
import { trackPixelCustom, trackPixelEvent } from '../lib/metaPixel';

/** Gold tab fixed to the right edge. It opens into a small card by itself once, when the
 *  visitor scrolls past the hero, and folds back as they keep scrolling. */
export default function RegisterTab({ heroRef, onRegister }: { heroRef: RefObject<HTMLElement | null>; onRegister: () => void }) {
    const [open, setOpen] = useState(false);
    const shownOnce = useRef(false);

    useEffect(() => {
        const el = heroRef.current;
        if (!el) return;
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting || shownOnce.current) return;
            shownOnce.current = true;
            setOpen(true);
        });
        observer.observe(el);
        return () => observer.disconnect();
    }, [heroRef]);

    useEffect(() => {
        if (!open) return;
        const from = window.scrollY;
        const onScroll = () => { if (Math.abs(window.scrollY - from) > 420) setOpen(false); };
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, [open]);

    const toggle = () => { shownOnce.current = true; setOpen(o => !o); };
    const small = 'inline-flex min-h-11 items-center gap-1.5 text-[12.5px] font-semibold text-ink-soft/75 hover:text-gold-deep';

    return (
        <aside aria-label="Register for the retreat" className="font-manrope">
            <button
                type="button"
                onClick={toggle}
                aria-expanded={open}
                inert={open}
                className={`fixed right-0 top-[56%] z-50 flex h-36 w-10 -translate-y-1/2 items-center justify-center rounded-l-2xl bg-gold text-forest shadow-[0_10px_30px_-8px_rgba(0,0,0,0.55)] ring-1 ring-ivory/50 transition-[transform,opacity] duration-500 ${open ? 'translate-x-2 opacity-0' : ''}`}
            >
                <span className="rotate-180 text-[13px] font-bold tracking-[0.08em] [writing-mode:vertical-rl]">Register here</span>
            </button>

            <div
                inert={!open}
                className={`fixed right-3 top-[56%] z-50 w-[15.5rem] -translate-y-1/2 rounded-[1.5rem] border border-gold/50 bg-ivory p-5 text-ink-soft shadow-[0_24px_60px_-16px_rgba(0,0,0,0.6)] transition-[transform,opacity] duration-500 ease-out motion-reduce:transition-none ${open ? 'translate-x-0 opacity-100' : 'translate-x-6 opacity-0'}`}
            >
                <button type="button" onClick={toggle} aria-label="Close" className="absolute right-1.5 top-1.5 flex h-11 w-11 items-center justify-center rounded-full text-ink-soft/55 hover:text-forest">
                    <X size={17} />
                </button>
                <p className="pr-8 font-cormorant text-[1.65rem] font-medium leading-[1.05] text-forest">Come to the mountains with us</p>
                <p className="mt-1.5 text-[12.5px] text-ink-soft/65">{ukRetreat.dates}</p>
                <button
                    type="button"
                    onClick={() => { setOpen(false); onRegister(); }}
                    className="mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-forest text-[14px] font-semibold text-ivory transition-colors hover:bg-forest-soft"
                >
                    Register here <ArrowRight size={16} aria-hidden="true" />
                </button>
                <a
                    href={UK_WHATSAPP_URL}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => trackPixelEvent('Lead', { content_name: 'Uttarakhand Retreat WhatsApp', placement: 'side card' })}
                    className="mt-2 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-forest/25 text-[13px] font-semibold text-forest transition-colors hover:border-forest"
                >
                    <MessageCircle size={16} aria-hidden="true" /> Register on WhatsApp
                </a>
                <div className="mt-1.5 flex items-center justify-between px-1">
                    <a href={UK_PDF} target="_blank" rel="noopener" onClick={() => trackPixelCustom('ItineraryDownload', { content_name: 'Uttarakhand Retreat PDF', placement: 'side card' })} className={small}>
                        <Download size={14} aria-hidden="true" /> Itinerary PDF
                    </a>
                    <a href={business.phoneHref} onClick={() => trackPixelEvent('Contact', { content_name: 'Uttarakhand Retreat Call', placement: 'side card' })} className={small}>
                        <Phone size={14} aria-hidden="true" /> Call us
                    </a>
                </div>
            </div>
        </aside>
    );
}
