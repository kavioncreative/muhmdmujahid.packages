import React from 'react';
import { FIVERR_PORTFOLIO_URL } from '../data/pricingData';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-neutral-200 py-10 text-xs text-neutral-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-center">
        
        {/* Navigation Links at Top */}
        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 font-semibold text-neutral-600">
          <a href="#packages" className="hover:text-neutral-900 transition-colors">
            Packages
          </a>
          <a href="#grand-slam" className="hover:text-neutral-900 transition-colors">
            Grand Slam
          </a>
          <a href="#compare" className="hover:text-neutral-900 transition-colors">
            Comparison
          </a>
          <a
            href={FIVERR_PORTFOLIO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-neutral-900 transition-colors"
          >
            Portfolio
          </a>
          <a href="#faq" className="hover:text-neutral-900 transition-colors">
            FAQ
          </a>
        </div>

        {/* Subtle Divider */}
        <div className="w-full max-w-xs mx-auto border-t border-neutral-100" />

        {/* Copyright at Bottom */}
        <p className="text-neutral-500 font-normal">
          © 2026 M. Mujahid. All rights reserved.
        </p>

      </div>
    </footer>
  );
};

