import React from 'react';
import { ExternalLink, CheckCircle2 } from 'lucide-react';
import { FIVERR_URL } from '../data/pricingData';

export const MeetDesigner: React.FC = () => {
  return (
    <section id="about" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 sm:mb-20 scroll-mt-24">
      <div className="bg-white rounded-2xl sm:rounded-3xl border border-neutral-200/90 p-8 sm:p-12 md:p-14 shadow-xs relative overflow-hidden">
        
        {/* Subtle decorative accent */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-3xl mx-auto text-center space-y-5 sm:space-y-6">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-neutral-100 text-neutral-800 text-xs font-extrabold uppercase tracking-widest">
            <span className="text-[10px] sm:text-xs">MEET YOUR DESIGNER</span>
          </div>

          <h2 className="text-[17px] sm:text-3xl md:text-4xl font-bold text-neutral-900 tracking-[0.015em] leading-[1.15] max-w-3xl mx-auto uppercase">
            DIRECT, 1-ON-1 CREATIVE SUPPORT<br className="hidden sm:block" />FOR YOUR BRAND LAUNCH
          </h2>

          <p className="text-[12px] sm:text-base text-neutral-600 font-normal leading-relaxed max-w-2xl mx-auto">
            Hi, I'm <strong className="text-neutral-900 font-bold">M. Mujahid</strong>. Unlike large agencies with complex account managers and hidden handoffs, you work directly with me from initial concept exploration to final vector deliverable export.
          </p>

          <p className="text-[12px] sm:text-base text-neutral-600 font-normal leading-relaxed max-w-2xl mx-auto">
            I specialize in crafting distinctive logo marks, social launch systems, stationery suites, and cohesive brand identity guidelines that make startups and growing businesses look trustworthy and established.
          </p>

          {/* Centered 2-column benefit grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 pt-3 max-w-2xl mx-auto text-xs sm:text-sm font-semibold text-neutral-800 text-left">
            <div className="flex items-center gap-2.5 bg-neutral-50/80 px-3.5 py-2.5 rounded-xl border border-neutral-100 min-h-[44px]">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span className="flex-1 min-w-0 leading-snug text-center sm:text-left">No templates or AI clip-art</span>
            </div>
            <div className="flex items-center gap-2.5 bg-neutral-50/80 px-3.5 py-2.5 rounded-xl border border-neutral-100 min-h-[44px]">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span className="flex-1 min-w-0 leading-snug text-center sm:text-left">AI, EPS, SVG, PDF & PNG formats</span>
            </div>
            <div className="flex items-center gap-2.5 bg-neutral-50/80 px-3.5 py-2.5 rounded-xl border border-neutral-100 min-h-[44px]">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span className="flex-1 min-w-0 leading-snug text-center sm:text-left">Responsive & direct communication</span>
            </div>
            <div className="flex items-center gap-2.5 bg-neutral-50/80 px-3.5 py-2.5 rounded-xl border border-neutral-100 min-h-[44px]">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span className="flex-1 min-w-0 leading-snug text-center sm:text-left">Available directly on Fiverr</span>
            </div>
          </div>

          {/* Centered CTA */}
          <div className="pt-3 flex justify-center">
            <a
              href={FIVERR_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-neutral-900 hover:bg-black text-white px-7 py-3.5 rounded-xl text-xs sm:text-sm font-extrabold transition-all shadow-md active:scale-95 cursor-pointer"
            >
              <span>Visit My Fiverr Profile</span>
              <ExternalLink className="w-4 h-4 text-emerald-400 stroke-[2.5]" />
            </a>
          </div>

        </div>

      </div>
    </section>
  );
};

