import React from 'react';
import { MessageSquare, ExternalLink } from 'lucide-react';
import { FIVERR_URL } from '../data/pricingData';

interface FinalCTAProps {
  onOpenConsultation: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onOpenConsultation }) => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 sm:mb-20">
      <div className="bg-neutral-900 text-white rounded-2xl sm:rounded-3xl p-8 sm:p-12 md:p-16 text-center relative overflow-hidden shadow-xl border border-neutral-800">
        
        {/* Subtle background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-2xl mx-auto relative z-10 space-y-4">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-neutral-800 text-amber-400 text-xs font-bold uppercase tracking-widest border border-neutral-700">
            <MessageSquare className="w-3.5 h-3.5" />
            <span className="text-[10px] sm:text-xs">M. Mujahid · Designer Support</span>
          </div>

          <h2 className="text-[17px] sm:text-3xl md:text-4xl font-bold tracking-[0.015em] leading-[1.15] text-white uppercase">
            Not sure which package fits your brand goals best?
          </h2>

          <p className="text-xs sm:text-base text-neutral-300 font-normal leading-relaxed">
            Tell me about what you're launching, or check my Fiverr profile for custom order packages and past reviews.
          </p>

          <div className="pt-4 flex justify-center">
            <a
              href={FIVERR_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-amber-400 hover:bg-amber-300 text-neutral-950 font-extrabold text-sm sm:text-base rounded-xl transition-all shadow-lg hover:shadow-amber-400/20 active:scale-95 cursor-pointer"
            >
              <span>Visit Fiverr Profile</span>
              <ExternalLink className="w-4 h-4 stroke-[2.5]" />
            </a>
          </div>

          <p className="text-[11px] text-neutral-400 pt-2">
            No obligation • Fast response • Direct 1-on-1 brand design consultation
          </p>

        </div>
      </div>
    </section>
  );
};
