import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SNEH_RETREATS, SNEH_PATH } from '../data/goaRetreat';
import RetreatBox from './RetreatBox';
import UpcomingRetreat from './UpcomingRetreat';

/** Home-page Sneh Retreats section: the upcoming retreat, then a small box per past retreat. */
export default function RetreatSpotlight() {
    return (
        <section className="relative py-16 md:py-24 px-4 md:px-6 section-glow overflow-hidden" id="activities">
            <div className="max-w-5xl mx-auto">
                <div className="text-center mb-10 md:mb-14 reveal">
                    <span className="eyebrow">{SNEH_RETREATS}</span>
                    <h2 className="mt-4 font-condensed uppercase text-white text-5xl md:text-7xl leading-[0.9] tracking-wide">
                        Beyond <span className="ember-text">The Lab</span>
                    </h2>
                    <p className="mt-4 max-w-xl mx-auto font-dm text-white/70 text-[15px] leading-relaxed">
                        Retreats with calisthenics, yoga and like-minded people, away from the city.
                    </p>
                </div>

                <UpcomingRetreat className="reveal" />

                <h3 className="mt-10 mb-3 font-condensed uppercase tracking-[0.2em] text-white/60 text-sm reveal">Our Work</h3>
                <RetreatBox className="reveal" />

                <Link to={SNEH_PATH} className="mt-6 flex items-center justify-between gap-4 rounded-2xl border border-white/15 px-5 py-4 font-dm text-[15px] text-white/85 hover:border-brand-orange hover:text-white transition-colors reveal">
                    <span>Private, corporate and family retreats too</span>
                    <ArrowRight size={18} className="shrink-0 text-brand-orange" aria-hidden="true" />
                </Link>
            </div>
        </section>
    );
}
