import React from 'react';
import { ShieldCheck, Zap, ExternalLink, ArrowDown } from 'lucide-react';
import { FIVERR_URL } from '../data/pricingData';

export const PricingHero: React.FC = () => {
  return (
    <section id="hero-section" className="pt-14 sm:pt-16 md:pt-20 lg:pt-22 pb-8 sm:pb-12 text-center w-full overflow-hidden">
      
      {/* Centered Main Hero Content Container */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 mb-10 sm:mb-12 md:mb-14 lg:mb-16">
        {/* Main Heading */}
        <h1 className="text-[17px] sm:text-[35px] font-bold text-neutral-900 tracking-[0.015em] leading-[1.15] sm:leading-[1.1] uppercase max-w-[340px] sm:max-w-[800px] mx-auto mb-3.5 sm:mb-6 text-center">
          BUILD A BRAND THAT<br />PEOPLE TAKE SERIOUSLY
        </h1>

        {/* Supporting text */}
        <p className="text-[12px] sm:text-base text-neutral-600 font-normal leading-relaxed max-w-2xl mx-auto mb-6 sm:mb-8 text-center w-[275px] sm:w-auto">
          You can lose potential customers before they ever contact you. When your branding feels inconsistent across your logo, social media, website, and marketing, people may question how established or trustworthy your business is. And when they don't feel confident in your brand, they may simply choose someone else. I create cohesive brand identities that make every customer touchpoint look professional, credible, and built to earn trust.
        </p>

        {/* Hero CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4">
          <a
            href="#packages"
            className="w-[270px] sm:w-auto px-7 py-3.5 bg-neutral-900 hover:bg-black text-white font-extrabold text-sm rounded-xl transition-all shadow-md active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
          >
            <span className="text-[12px] sm:text-sm">Explore Packages</span>
            <ArrowDown className="w-4 h-4 text-amber-400" />
          </a>

          <a
            href={FIVERR_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-[270px] sm:w-auto px-7 py-3.5 bg-white hover:bg-neutral-50 text-neutral-900 border border-neutral-300 font-extrabold text-sm rounded-xl transition-all shadow-sm active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
          >
            <span className="text-[12px] sm:text-sm">View Fiverr Profile</span>
            <ExternalLink className="w-4 h-4 text-emerald-600 stroke-[2.5]" />
          </a>
        </div>
      </div>

      {/* Full-bleed edge-to-edge horizontal benefits marquee */}
      <div className="py-2.5 sm:py-3 border-y border-neutral-200/60 w-full overflow-hidden relative">
        {/* Subtle gradient edge fades tuned to background #FAF9F6 */}
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-12 sm:w-24 bg-gradient-to-r from-[#FAF9F6] to-transparent z-10" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-12 sm:w-24 bg-gradient-to-l from-[#FAF9F6] to-transparent z-10" />

        <div className="flex overflow-hidden py-1">
          <div className="animate-marquee flex items-center gap-4 sm:gap-6 md:gap-8 text-xs sm:text-sm font-medium text-neutral-600">
            {[0, 1].map((blockIndex) => (
              <div 
                key={blockIndex} 
                className="flex items-center gap-4 sm:gap-6 md:gap-8 shrink-0"
                {...(blockIndex === 1 ? { 'aria-hidden': 'true' } : {})}
              >
                {[0, 1, 2].map((setIndex) => (
                  <React.Fragment key={setIndex}>
                    <div className="flex items-center gap-1.5 shrink-0 whitespace-nowrap">
                      <Zap className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>FULL BRAND OWNERSHIP</span>
                    </div>
                    <span className="text-neutral-300 shrink-0">•</span>
                    <div className="flex items-center gap-1.5 shrink-0 whitespace-nowrap">
                      <ShieldCheck className="w-4 h-4 text-neutral-800 shrink-0" />
                      <span>100% CUSTOM - NO AI-GENERATED DESIGNS</span>
                    </div>
                    <span className="text-neutral-300 shrink-0">•</span>
                    <div className="flex items-center gap-1.5 shrink-0 whitespace-nowrap">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0"></span>
                      <span>UNLIMITED REFINEMENT ON THE SELECTED DIRECTION</span>
                    </div>
                    <span className="text-neutral-300 shrink-0">•</span>
                  </React.Fragment>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
};
