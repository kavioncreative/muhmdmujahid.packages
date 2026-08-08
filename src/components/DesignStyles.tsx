import React from 'react';
import { Sparkles, Compass, Type, Shield, Box, Sparkle, Smile, Crown, Cpu, Shapes, ExternalLink } from 'lucide-react';
import { FIVERR_PORTFOLIO_URL } from '../data/pricingData';

interface StyleItem {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
}

const DESIGN_STYLES: StyleItem[] = [
  {
    id: 'minimalist',
    name: 'Minimalist',
    description: 'Clean, simple & timeless',
    icon: <Compass className="w-5 h-5 text-neutral-800" />,
  },
  {
    id: 'monogram',
    name: 'Monogram',
    description: 'Distinctive letter-based identities',
    icon: <Type className="w-5 h-5 text-neutral-800" />,
  },
  {
    id: 'lettermark',
    name: 'Lettermark',
    description: 'Smart initials & refined typography',
    icon: <Sparkles className="w-5 h-5 text-neutral-800" />,
  },
  {
    id: 'wordmark',
    name: 'Wordmark',
    description: 'Typography-led brand identities',
    icon: (
      <svg className="w-5 h-5 stroke-neutral-800" fill="none" viewBox="0 0 24 24" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 7V4h16v3M9 20h6M12 4v16" />
      </svg>
    ),
  },
  {
    id: 'abstract',
    name: 'Abstract',
    description: 'Unique conceptual marks',
    icon: <Shapes className="w-5 h-5 text-neutral-800" />,
  },
  {
    id: 'mascot',
    name: 'Mascot',
    description: 'Expressive characters & personalities',
    icon: <Smile className="w-5 h-5 text-neutral-800" />,
  },
  {
    id: 'emblem',
    name: 'Emblem',
    description: 'Classic badges & modern crests',
    icon: <Shield className="w-5 h-5 text-neutral-800" />,
  },
  {
    id: 'geometric',
    name: 'Geometric',
    description: 'Precise, structured & scalable',
    icon: <Box className="w-5 h-5 text-neutral-800" />,
  },
  {
    id: 'modern-tech',
    name: 'Modern / Tech',
    description: 'Contemporary identities for SaaS & technology',
    icon: <Cpu className="w-5 h-5 text-neutral-800" />,
  },
  {
    id: 'luxury',
    name: 'Luxury',
    description: 'Refined, elegant & premium aesthetics',
    icon: <Crown className="w-5 h-5 text-neutral-800" />,
  },
];

export const DesignStyles: React.FC = () => {
  return (
    <section id="styles" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 sm:mb-20 scroll-mt-24">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-neutral-100 text-neutral-800 text-xs font-extrabold uppercase tracking-widest mb-3">
          <Sparkle className="w-3.5 h-3.5 text-neutral-700" />
          <span className="text-[10px] sm:text-xs">DESIGN EXPERTISE</span>
        </div>

        <h2 className="text-[17px] sm:text-3xl md:text-4xl font-bold text-neutral-900 tracking-[0.015em] leading-[1.15] mb-3 uppercase">
          Styles I Work With
        </h2>

        <p className="text-[12px] sm:text-base text-neutral-600 font-normal leading-relaxed">
          From timeless wordmarks to expressive mascots, I create logo identities tailored to the personality and positioning of each brand.
        </p>
      </div>

      {/* Styles Grid - 10 Non-interactive cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {DESIGN_STYLES.map((style) => (
          <div
            key={style.id}
            className="bg-white rounded-2xl p-5 border border-neutral-200/80 shadow-xs flex flex-col justify-between min-h-[140px] hover:border-neutral-300 transition-colors"
          >
            <div className="w-10 h-10 rounded-xl bg-neutral-100/90 flex items-center justify-center mb-4">
              {style.icon}
            </div>

            <div>
              <h3 className="font-extrabold text-neutral-900 text-sm sm:text-base tracking-tight mb-1">
                {style.name}
              </h3>
              <p className="text-xs text-neutral-500 font-normal leading-snug">
                {style.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Dark Portfolio CTA Banner */}
      <div className="mt-8 text-center bg-neutral-900 text-white rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4 border border-neutral-800">
        <div className="text-center sm:text-left">
          <h4 className="text-base font-extrabold text-white text-center sm:text-left">Want to see my complete portfolio & client feedback?</h4>
          <p className="text-xs text-neutral-400 mt-1 text-center sm:text-left">View full case studies and verified buyer reviews directly on Fiverr.</p>
        </div>

        <a
          href={FIVERR_PORTFOLIO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 bg-amber-400 hover:bg-amber-300 text-neutral-950 font-extrabold text-xs sm:text-sm rounded-xl transition-all shadow cursor-pointer whitespace-nowrap flex items-center gap-2"
        >
          <span>See Full Portfolio on Fiverr</span>
          <ExternalLink className="w-4 h-4 stroke-[2.5]" />
        </a>
      </div>
    </section>
  );
};
