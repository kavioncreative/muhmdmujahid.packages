import React, { useState } from 'react';
import { ExternalLink, Menu, X } from 'lucide-react';
import { FIVERR_URL, FIVERR_PORTFOLIO_URL } from '../data/pricingData';

interface HeaderNavProps {
  onOpenConsultation: () => void;
}

export const HeaderNav: React.FC<HeaderNavProps> = ({ onOpenConsultation }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#FAF9F6]/90 backdrop-blur-md border-b border-neutral-200/80 transition-all duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
        
        {/* Personal Brand Identity */}
        <a href="#packages" className="flex flex-col justify-center group">
          <span className="font-extrabold text-base sm:text-lg tracking-tight text-neutral-900 leading-tight group-hover:text-neutral-700 transition-colors">
            M. MUJAHID
          </span>
          <span className="text-[10px] sm:text-[11px] font-semibold text-neutral-500 uppercase tracking-wider">
            Logo & Brand Identity Designer
          </span>
        </a>

        {/* Desktop Nav Links */}
        <nav id="desktop-nav" className="hidden md:flex items-center space-x-7 text-sm font-semibold text-neutral-600">
          <a href="#packages" className="hover:text-neutral-900 transition-colors">
            Packages
          </a>
          <a href="#grand-slam" className="hover:text-neutral-900 transition-colors flex items-center gap-1.5">
            <span>Grand Slam</span>
            <span className="px-1.5 py-0.5 text-[10px] font-extrabold bg-amber-100 text-amber-900 rounded border border-amber-300">
              $899
            </span>
          </a>
          <a href="#compare" className="hover:text-neutral-900 transition-colors">
            Compare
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
        </nav>

        {/* Action Callouts */}
        <div className="hidden sm:flex items-center">
          <a
            href={FIVERR_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 bg-neutral-900 hover:bg-black text-white px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold tracking-wide transition-all shadow-sm hover:shadow active:scale-95 cursor-pointer"
          >
            <span>View Fiverr Profile</span>
            <ExternalLink className="w-3.5 h-3.5 text-emerald-400 stroke-[2.5]" />
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-lg text-neutral-700 hover:bg-neutral-100 transition-colors"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-neutral-200 px-4 py-6 space-y-4 shadow-lg animate-in fade-in slide-in-from-top-2">
          <div className="flex flex-col space-y-2 font-medium text-neutral-700 text-sm">
            <a
              href="#packages"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-lg hover:bg-neutral-100 font-semibold"
            >
              Packages ($10–$70)
            </a>
            <a
              href="#grand-slam"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-lg bg-neutral-950 text-white font-bold flex items-center justify-between"
            >
              <span>Grand Slam Launch System</span>
              <span className="text-amber-400 font-extrabold">$899</span>
            </a>
            <a
              href="#compare"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-lg hover:bg-neutral-100 font-semibold"
            >
              Compare Matrix
            </a>
            <a
              href={FIVERR_PORTFOLIO_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-lg hover:bg-neutral-100 font-semibold"
            >
              Selected Portfolio Work
            </a>
            <a
              href="#faq"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-lg hover:bg-neutral-100 font-semibold"
            >
              Frequently Asked Questions
            </a>
          </div>

          <div className="pt-3 border-t border-neutral-100 flex flex-col">
            <a
              href={FIVERR_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 bg-neutral-900 text-white font-bold text-sm rounded-xl flex items-center justify-center gap-2 shadow"
            >
              <span>View Fiverr Profile ↗</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
