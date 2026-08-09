import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { DESIGN_FAQS } from '../data/pricingData';

interface FAQSectionProps {
  onOpenConsultation?: () => void;
}

export const FAQSection: React.FC<FAQSectionProps> = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 sm:mb-24 scroll-mt-24">
      {/* Header */}
      <div className="text-center mb-8 sm:mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-100 text-neutral-800 text-xs font-bold uppercase tracking-widest mb-3">
          <HelpCircle className="w-3.5 h-3.5 text-neutral-600" />
          <span className="text-[10px] sm:text-xs">Got Questions?</span>
        </div>
        <h2 className="text-[17px] sm:text-3xl font-bold text-neutral-900 tracking-[0.015em] leading-[1.15] mb-2 uppercase">
          Frequently Asked Questions
        </h2>
        <p className="text-[12px] sm:text-sm text-neutral-600 max-w-xl mx-auto text-center">
          Everything you need to know about my design process, turnaround times, vector deliverables, and ordering.
        </p>
      </div>

      {/* Accordions */}
      <div className="space-y-3">
        {DESIGN_FAQS.map((faq, index) => {
          const isOpen = openIndex === index;

          return (
            <div
              key={index}
              className="bg-white border border-neutral-200/90 rounded-2xl overflow-hidden transition-all duration-200 hover:border-neutral-300 shadow-sm"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full p-5 text-left font-bold text-neutral-900 flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
              >
                <span className="text-sm sm:text-base">{faq.question}</span>
                <span
                  className={`p-1 rounded-full bg-neutral-100 text-neutral-600 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 bg-neutral-900 text-white' : ''
                  }`}
                >
                  <ChevronDown className="w-4 h-4" />
                </span>
              </button>

              {isOpen && (
                <div className="px-5 pb-5 pt-0 text-xs sm:text-sm text-neutral-600 leading-relaxed border-t border-neutral-100 mt-1 pt-3 animate-in fade-in duration-200">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};

