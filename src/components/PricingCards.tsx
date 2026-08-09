import React from 'react';
import { PRIMARY_PACKAGES, PricingPackage } from '../data/pricingData';
import { PricingCardItem } from './PricingCardItem';

interface PricingCardsProps {
  onSelectPackage: (pkg: PricingPackage) => void;
}

export const PricingCards: React.FC<PricingCardsProps> = ({ onSelectPackage }) => {
  return (
    <section id="packages" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-7 sm:pt-11 md:pt-14 lg:pt-16 mb-6 lg:mb-8 scroll-mt-24">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
        <h2 className="text-[17px] sm:text-3xl md:text-4xl font-bold text-neutral-900 tracking-[0.015em] leading-[1.15] mb-3 uppercase w-[265px] sm:w-auto mx-auto pl-0">
          Choose the Right Package for Your Brand
        </h2>
        <p className="text-[12px] sm:text-base text-neutral-600 font-normal leading-relaxed max-w-xl mx-auto text-center">
          From a professional logo to a complete brand launch system, choose the level of creative support that fits your needs.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
        {PRIMARY_PACKAGES.map((pkg) => (
          <PricingCardItem
            key={pkg.id}
            pkg={pkg}
            onSelectPackage={onSelectPackage}
          />
        ))}
      </div>
    </section>
  );
};
