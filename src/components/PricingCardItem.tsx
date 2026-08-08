import React from 'react';
import { Check, Clock, Sparkles, ArrowRight } from 'lucide-react';
import { PricingPackage } from '../data/pricingData';

interface PricingCardItemProps {
  pkg: PricingPackage;
  onSelectPackage: (pkg: PricingPackage) => void;
}

export const PricingCardItem: React.FC<PricingCardItemProps> = ({ pkg, onSelectPackage }) => {
  const isBestSeller = pkg.isBestSeller;

  return (
    <div
      className={`relative flex flex-col justify-between rounded-2xl p-6 sm:p-8 transition-all duration-200 ${
        isBestSeller
          ? 'bg-white border-2 border-neutral-900 shadow-xl ring-1 ring-neutral-900/10 md:-translate-y-1 z-10'
          : 'bg-white/90 border border-neutral-200/90 hover:border-neutral-300 shadow-sm hover:shadow-md'
      }`}
    >
      {/* Badge for Best Seller */}
      {isBestSeller && (
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-neutral-900 text-amber-400 font-extrabold text-[11px] uppercase tracking-wider px-3.5 py-1 rounded-full shadow-md flex items-center gap-1.5 border border-neutral-800">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>{pkg.badge || 'BEST SELLER'}</span>
        </div>
      )}

      <div>
        {/* Title & Subtitle */}
        <div className="mb-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight">
              {pkg.name}
            </h3>
            {pkg.turnAround && (
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-neutral-500 bg-neutral-100 px-2.5 py-1 rounded-md">
                <Clock className="w-3 h-3 text-neutral-400" />
                {pkg.turnAround.replace(' Turnaround', '')}
              </span>
            )}
          </div>
          <p className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mt-1">
            {pkg.subtitle}
          </p>
        </div>

        {/* Price Presentation */}
        <div className="mb-5 pb-5 border-b border-neutral-100">
          <div className="flex items-baseline gap-1">
            <span className="text-4xl sm:text-5xl font-extrabold text-neutral-900 tracking-tight">
              {pkg.currency}{pkg.price}
            </span>
            <span className="text-xs font-medium text-neutral-500 uppercase tracking-widest">
              USD / Flat Fee
            </span>
          </div>
          <p className="text-xs text-neutral-600 mt-2.5 leading-relaxed min-h-[2.5rem]">
            {pkg.description}
          </p>
        </div>

        {/* Feature List */}
        <div className="space-y-3 mb-8">
          <p className="text-xs font-bold uppercase tracking-wider text-neutral-400 mb-3">
            What's Included:
          </p>
          {pkg.features.map((feature, idx) => (
            <div key={idx} className="flex items-start gap-2.5 group">
              <div
                className={`mt-0.5 rounded-full p-0.5 flex-shrink-0 ${
                  isBestSeller
                    ? 'bg-neutral-900 text-amber-400'
                    : 'bg-neutral-100 text-neutral-800 border border-neutral-200'
                }`}
              >
                <Check className="w-3.5 h-3.5 stroke-[3]" />
              </div>
              <span className="text-xs sm:text-sm text-neutral-700 font-medium leading-tight group-hover:text-neutral-900 transition-colors">
                {feature}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom CTA & Best For */}
      <div className="pt-4 border-t border-neutral-100 space-y-4">
        <button
          onClick={() => onSelectPackage(pkg)}
          className={`w-full py-3.5 px-5 rounded-xl font-bold text-sm tracking-wide transition-all flex items-center justify-center gap-2 cursor-pointer ${
            isBestSeller
              ? 'bg-neutral-900 hover:bg-black text-white shadow-md hover:shadow-lg active:scale-[0.99]'
              : 'bg-neutral-100 hover:bg-neutral-900 text-neutral-900 hover:text-white border border-neutral-200/80 active:scale-[0.99]'
          }`}
        >
          <span>{pkg.ctaText}</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        <div className="bg-neutral-50 p-3 rounded-lg border border-neutral-100">
          <p className="text-[11px] leading-relaxed text-neutral-500 font-normal">
            <strong className="font-semibold text-neutral-700">Best For: </strong>
            {pkg.bestFor}
          </p>
        </div>
      </div>
    </div>
  );
};
