import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { UK_FORM_EMBED_URL, UK_FORM_URL } from '../data/uttarakhandRetreat';
import { trackPixelEvent } from '../lib/metaPixel';

/** The Tally registration form in a pop-up: full screen on phones, a tall card on laptops.
 *  Tapping outside does not close it, so nobody loses a half-filled form by accident. */
export default function RegistrationModal({ onClose }: { onClose: () => void }) {
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
        // Tally posts a message to the page when the form is sent
        const onMessage = (e: MessageEvent) => {
            if (e.origin === 'https://tally.so' && typeof e.data === 'string' && e.data.includes('Tally.FormSubmitted')) {
                trackPixelEvent('Lead', { content_name: 'Uttarakhand Retreat Registration' });
            }
        };
        document.addEventListener('keydown', onKey);
        window.addEventListener('message', onMessage);
        const before = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', onKey);
            window.removeEventListener('message', onMessage);
            document.body.style.overflow = before;
        };
    }, [onClose]);

    return (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-forest/80 backdrop-blur-sm sm:p-6" role="dialog" aria-modal="true" aria-label="Register for the Uttarakhand Retreat">
            <div className="flex h-[100dvh] w-full flex-col overflow-hidden bg-[#14110f] shadow-2xl sm:h-[90dvh] sm:max-w-2xl sm:rounded-[1.75rem]">
                <div className="flex shrink-0 items-center justify-between gap-4 bg-forest py-2 pl-5 pr-2.5 text-ivory">
                    <p className="font-cormorant text-[1.4rem] font-medium leading-tight">Uttarakhand Retreat</p>
                    <button type="button" onClick={onClose} aria-label="Close" autoFocus className="flex h-11 w-11 items-center justify-center rounded-full hover:text-gold">
                        <X size={20} />
                    </button>
                </div>
                <div className="relative min-h-0 flex-1 px-3 sm:px-6">
                    {!loaded && (
                        <p className="absolute inset-0 flex items-center justify-center px-6 text-center font-manrope text-[14px] text-ivory/70">
                            <span>Opening the form… <a href={UK_FORM_URL} target="_blank" rel="noreferrer" className="underline hover:text-gold">Not loading? Open it here</a></span>
                        </p>
                    )}
                    <iframe src={UK_FORM_EMBED_URL} title="Sneh Retreats Uttarakhand registration form" onLoad={() => setLoaded(true)} className="relative h-full w-full border-0" />
                </div>
            </div>
        </div>
    );
}
