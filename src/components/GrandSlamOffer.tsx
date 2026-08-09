import React, { useState } from 'react';
import { Check, Crown, ChevronDown, ChevronUp, ArrowRight, Zap, Shield, Star, Clock } from 'lucide-react';
import { GRAND_SLAM_OFFER } from '../data/pricingData';

interface GrandSlamOfferProps {
  onSelectGrandSlam: () => void;
}

export const GrandSlamOffer: React.FC<GrandSlamOfferProps> = ({ onSelectGrandSlam }) => {
  // Mobile accordion state for category expansion
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({
    'cat-01': true,
    'cat-02': true,
    'cat-03': true,
    'cat-[all]': true,
  });

  const [allExpanded, setAllExpanded] = useState(true);

  const toggleCategory = (id: string) => {
    setExpandedCategories((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const toggleExpandAll = () => {
    const nextState = !allExpanded;
    setAllExpanded(nextState);
    const newExpanded: Record<string, boolean> = {};
    GRAND_SLAM_OFFER.categories.forEach((cat) => {
      newExpanded[cat.id] = nextState;
    });
    setExpandedCategories(newExpanded);
  };

  return (
    <section id="grand-slam" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-14 sm:mb-20 lg:mb-24 scroll-mt-24">
      {/* Container aligned strictly with 3-card section edges */}
      <div className="bg-neutral-950 text-white rounded-2xl sm:rounded-3xl border border-neutral-800 shadow-2xl overflow-hidden relative">
        
        {/* Subtle decorative background subtle radial shimmer */}
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

        {/* Outer Banner Content */}
        <div className="p-6 sm:p-10 md:p-12 lg:p-14 relative z-10">
          
          {/* Header Row: Title, Price, CTA */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-8 sm:pb-10 border-b border-neutral-800/80">
            
            <div className="max-w-2xl space-y-3">
              {/* Eyebrow Badge & Personal Attribution */}
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gradient-to-r from-amber-500/20 to-amber-400/10 text-amber-400 border border-amber-500/30 text-xs font-extrabold uppercase tracking-widest shadow-inner">
                  <Crown className="w-3.5 h-3.5 text-amber-400" />
                  <span className="text-[10px] sm:text-xs text-center">{GRAND_SLAM_OFFER.eyebrow}</span>
                </div>
                <span className="text-xs text-neutral-400 font-semibold uppercase tracking-wider text-center sm:text-left">
                  Designed by M. Mujahid
                </span>
              </div>

              {/* Main Title */}
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-[0.015em] text-white leading-[1.15] uppercase text-center sm:text-left">
                {GRAND_SLAM_OFFER.title}
              </h2>

              {/* Supporting Statement */}
              <p className="text-[12px] sm:text-base md:text-lg text-neutral-300 font-normal leading-relaxed text-center sm:text-left w-full mx-auto sm:mx-0">
                {GRAND_SLAM_OFFER.supportingStatement}
              </p>

              {/* Highlights */}
              <div className="flex flex-col items-center justify-center sm:flex-row sm:flex-wrap sm:justify-start gap-3 pt-2 w-full">
                <span className="inline-flex items-center gap-1.5 text-[9px] sm:text-xs text-neutral-300 bg-neutral-900 px-3 py-1 rounded-lg border border-neutral-800 font-medium">
                  <Clock className="w-3.5 h-3.5 text-amber-400" />
                  Turnaround: 24 Hours
                </span>
                <span className="inline-flex items-center gap-1.5 text-[9px] sm:text-xs text-neutral-300 bg-neutral-900 px-3 py-1 rounded-lg border border-neutral-800 font-medium">
                  <Clock className="w-3.5 h-3.5 text-amber-400" />
                  Project Completion: 20 Days
                </span>
                <span className="inline-flex items-center gap-1.5 text-[9px] sm:text-xs text-neutral-300 bg-neutral-900 px-3 py-1 rounded-lg border border-neutral-800 font-medium">
                  <Shield className="w-3.5 h-3.5 text-emerald-400" />
                  Complete Brand Ownership
                </span>
                <span className="inline-flex items-center gap-1.5 text-[9px] sm:text-xs text-neutral-300 bg-neutral-900 px-3 py-1 rounded-lg border border-neutral-800 font-medium">
                  <Star className="w-3.5 h-3.5 text-amber-400" />
                  Unlimited Revision Rounds
                </span>
              </div>
            </div>

            {/* Price & Primary Action Box */}
            <div className="bg-neutral-900/90 border border-neutral-800 p-6 sm:p-8 rounded-2xl flex flex-col justify-center items-stretch lg:min-w-[340px] text-center shadow-lg">
              <div className="text-[11px] font-bold uppercase tracking-widest text-neutral-400 mb-1">
                All-Inclusive Investment
              </div>
              
              <div className="flex items-baseline justify-center gap-2 mb-2">
                <span className="text-5xl sm:text-6xl font-black text-white tracking-tight">
                  {GRAND_SLAM_OFFER.currency}{GRAND_SLAM_OFFER.price}
                </span>
                <span className="text-xs text-neutral-400 font-semibold uppercase tracking-wider">
                  USD
                </span>
              </div>

              <p className="text-xs text-neutral-400 mb-4 w-full text-center">
                {GRAND_SLAM_OFFER.microcopy}
              </p>

              {/* Timeline & Turnaround Section */}
              <div className="bg-neutral-950/80 border border-neutral-800 rounded-xl p-3.5 text-left mb-5 space-y-2.5">
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-amber-400 uppercase tracking-wider">
                    <Clock className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>TURNAROUND TIME: 24 HOURS</span>
                  </div>
                  <p className="text-[10px] sm:text-[10.5px] text-neutral-400 leading-tight mt-0.5 pl-5">
                    Turnaround Time: Design updates are delivered within this timeframe.
                  </p>
                </div>

                <div className="pt-2 border-t border-neutral-800/80">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-amber-400 uppercase tracking-wider">
                    <Clock className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>PROJECT COMPLETION: 20 DAYS</span>
                  </div>
                  <p className="text-[10px] sm:text-[10.5px] text-neutral-400 leading-tight mt-0.5 pl-5">
                    Project Completion: Estimated time to complete the full project.
                  </p>
                </div>
              </div>

              <button
                onClick={onSelectGrandSlam}
                className="w-full py-4 px-4 sm:px-6 font-extrabold text-sm sm:text-base rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 mb-2 bg-amber-400 hover:bg-amber-300 text-neutral-950 shadow-amber-400/20 active:scale-[0.98] cursor-pointer"
              >
                <span className="hidden sm:inline">Get Started with Grand Slam ($899)</span>
                <span className="sm:hidden">Get Grand Slam ($899)</span>
                <ArrowRight className="w-5 h-5 stroke-[2.5]" />
              </button>

              <span className="text-[11px] text-neutral-500 mt-1">
                🔒 Direct Communication • Custom Kickoff Brief
              </span>
            </div>

          </div>

          {/* Section Header for Categories & Mobile Toggle */}
          <div className="pt-8 sm:pt-10 mb-6 sm:mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-center sm:text-left">
              <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight flex items-center justify-center sm:justify-start gap-2">
                <span className="text-center">Everything Included in the Grand Slam System</span>
              </h3>
              <p className="text-xs text-neutral-400 mt-0.5 text-center sm:text-left">
                No hidden add-ons. Every asset required for a world-class brand launch.
              </p>
            </div>

            {/* Mobile Expand / Collapse All Toggle */}
            <button
              onClick={toggleExpandAll}
              className="sm:hidden self-center inline-flex items-center gap-1.5 px-3 py-1.5 bg-neutral-900 border border-neutral-800 text-neutral-300 text-xs font-semibold rounded-lg hover:bg-neutral-800 transition-colors"
            >
              {allExpanded ? (
                <>
                  <ChevronUp className="w-3.5 h-3.5" />
                  <span>Collapse Categories</span>
                </>
              ) : (
                <>
                  <ChevronDown className="w-3.5 h-3.5" />
                  <span>Expand All Categories</span>
                </>
              )}
            </button>
          </div>

          {/* 8 Included Categories Grid - Clean 2-Column layout on desktop/tablet, 1-column on mobile */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {GRAND_SLAM_OFFER.categories.map((cat) => {
              const isExpanded = expandedCategories[cat.id] ?? true;

              return (
                <div
                  key={cat.id}
                  className="bg-neutral-900/60 border border-neutral-800/80 rounded-xl p-5 hover:border-neutral-700 transition-all flex flex-col justify-between"
                >
                  <div>
                    {/* Category Header */}
                    <button
                      onClick={() => toggleCategory(cat.id)}
                      className="w-full flex items-start justify-between text-left gap-2 mb-3 cursor-pointer group"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="text-[10px] sm:text-xs font-black text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded border border-amber-400/20 font-mono">
                          {cat.number}
                        </span>
                        <h4 className="text-[10px] sm:text-sm font-extrabold uppercase tracking-wider text-neutral-100 group-hover:text-amber-300 transition-colors">
                          {cat.title}
                        </h4>
                      </div>
                      
                      {/* Chevron indicator on small screens */}
                      <span className="lg:hidden text-neutral-500 group-hover:text-neutral-300">
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </span>
                    </button>

                    {/* Category Items List */}
                    <div className={`${isExpanded ? 'block' : 'hidden lg:block'} space-y-2.5 mt-3 pt-3 border-t border-neutral-800/80`}>
                      {cat.items.map((item, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs sm:text-sm text-neutral-300">
                          <Check className="w-3.5 h-3.5 text-amber-400 stroke-[3] mt-0.5 flex-shrink-0" />
                          <span className="leading-snug">{item}</span>
                        </div>
                      ))}

                      {cat.note && (
                        <div className="mt-3 p-2.5 bg-amber-500/5 rounded border border-amber-500/20 text-[11px] text-amber-200/90 leading-relaxed italic">
                          "{cat.note}"
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom CTA Banner inside Grand Slam */}
          <div className="mt-10 pt-8 border-t border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="text-center sm:text-left">
              <p className="text-sm font-bold text-white pb-[2px] sm:pb-0">
                Ready to transform your visual identity with the Grand Slam System?
              </p>
              <p className="text-xs text-neutral-400 pt-[4px] pl-[1px] sm:pt-0 sm:pl-0">
                Guaranteed satisfaction, complete master vector files & 24-hour initial turnaround.
              </p>
            </div>

            <button
              onClick={onSelectGrandSlam}
              className="w-full sm:w-auto px-6 sm:px-8 py-3.5 bg-amber-400 hover:bg-amber-300 text-neutral-950 font-extrabold text-sm rounded-xl transition-all shadow-md active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
            >
              <span className="hidden sm:inline text-sm">Get Started with Grand Slam ($899)</span>
              <span className="sm:hidden text-sm">Get Grand Slam ($899)</span>
              <ArrowRight className="w-4 h-4 stroke-[2.5]" />
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};
