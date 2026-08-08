import React, { useState } from 'react';
import { Check, Minus, Crown, Filter, ChevronRight } from 'lucide-react';
import { COMPARISON_ROWS, ComparisonRow, PricingPackage, PRIMARY_PACKAGES } from '../data/pricingData';

interface ComparisonTableProps {
  onSelectPackage: (pkgId: string) => void;
}

export const ComparisonTable: React.FC<ComparisonTableProps> = ({ onSelectPackage }) => {
  // Mobile view mode toggle: 'table' vs 'card'
  const [viewMode, setViewMode] = useState<'table' | 'cards'>('table');
  const [selectedMobilePackage, setSelectedMobilePackage] = useState<string>('grand-slam');

  // Group rows by category for easier scanning
  const categories = Array.from(new Set(COMPARISON_ROWS.map((r) => r.category || 'General')));

  const renderCellValue = (val: string | boolean, isGrandSlam = false) => {
    if (typeof val === 'boolean') {
      return val ? (
        <div className="flex justify-center">
          <div
            className={`w-6 h-6 rounded-full flex items-center justify-center ${
              isGrandSlam
                ? 'bg-amber-400 text-neutral-950 shadow-sm'
                : 'bg-emerald-100 text-emerald-800'
            }`}
          >
            <Check className="w-3.5 h-3.5 stroke-[3]" />
          </div>
        </div>
      ) : (
        <div className="flex justify-center">
          <Minus className="w-4 h-4 text-neutral-300" />
        </div>
      );
    }

    return (
      <span
        className={`text-xs sm:text-sm font-semibold ${
          isGrandSlam ? 'text-amber-400 font-bold' : 'text-neutral-800'
        }`}
      >
        {val}
      </span>
    );
  };

  return (
    <section id="compare" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6 md:pt-8 lg:pt-10 mb-16 sm:mb-24">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-100 text-neutral-800 text-xs font-bold uppercase tracking-widest mb-3">
          <Filter className="w-3.5 h-3.5 text-neutral-600" />
          <span className="text-[10px] sm:text-xs">Feature Matrix</span>
        </div>
        <h2 className="text-[17px] sm:text-3xl md:text-4xl font-bold text-neutral-900 tracking-[0.015em] leading-[1.15] mb-3 uppercase">
          Compare Packages
        </h2>
        <p className="text-xs sm:text-base text-neutral-600 font-normal">
          See exactly what's included in each package.
        </p>
      </div>

      {/* Mobile View Toggle Switch (Table vs Cards) */}
      <div className="flex md:hidden items-center justify-between bg-neutral-100 p-1.5 rounded-xl mb-6 max-w-sm mx-auto">
        <button
          onClick={() => setViewMode('table')}
          className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
            viewMode === 'table'
              ? 'bg-white text-neutral-900 shadow-sm'
              : 'text-neutral-500 hover:text-neutral-900'
          }`}
        >
          Scrollable Table
        </button>
        <button
          onClick={() => setViewMode('cards')}
          className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
            viewMode === 'cards'
              ? 'bg-white text-neutral-900 shadow-sm'
              : 'text-neutral-500 hover:text-neutral-900'
          }`}
        >
          Single Package View
        </button>
      </div>

      {/* MOBILE SINGLE PACKAGE SELECTOR (When viewMode === 'cards' on mobile) */}
      {viewMode === 'cards' && (
        <div className="md:hidden space-y-6">
          {/* Package Selector Pills */}
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
            <button
              onClick={() => setSelectedMobilePackage('starter')}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                selectedMobilePackage === 'starter'
                  ? 'bg-neutral-900 text-white shadow-md'
                  : 'bg-white text-neutral-700 border border-neutral-200'
              }`}
            >
              Starter ($10)
            </button>
            <button
              onClick={() => setSelectedMobilePackage('best-seller')}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                selectedMobilePackage === 'best-seller'
                  ? 'bg-neutral-900 text-white shadow-md'
                  : 'bg-white text-neutral-700 border border-neutral-200'
              }`}
            >
              Professional ($30)
            </button>
            <button
              onClick={() => setSelectedMobilePackage('complete-brand')}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                selectedMobilePackage === 'complete-brand'
                  ? 'bg-neutral-900 text-white shadow-md'
                  : 'bg-white text-neutral-700 border border-neutral-200'
              }`}
            >
              Brand Identity ($70)
            </button>
            <button
              onClick={() => setSelectedMobilePackage('grand-slam')}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1 ${
                selectedMobilePackage === 'grand-slam'
                  ? 'bg-neutral-950 text-amber-400 border border-amber-500/40 shadow-md'
                  : 'bg-amber-50 text-amber-900 border border-amber-200'
              }`}
            >
              <Crown className="w-3.5 h-3.5" />
              <span>Grand Slam ($899)</span>
            </button>
          </div>

          {/* Selected Package Details Card */}
          <div className="bg-white rounded-2xl border border-neutral-200 shadow-lg p-6">
            <div className="flex flex-col items-center text-center gap-3 pb-4 border-b border-neutral-100 mb-4">
              <div className="w-full text-center">
                <h3 className="text-xl font-extrabold text-neutral-900">
                  {selectedMobilePackage === 'starter' && 'Starter Package'}
                  {selectedMobilePackage === 'best-seller' && 'Professional Package'}
                  {selectedMobilePackage === 'complete-brand' && 'Brand Identity Package'}
                  {selectedMobilePackage === 'grand-slam' && 'Grand Slam Launch System'}
                </h3>
                <p className="text-xs text-neutral-500 mt-1">
                  {selectedMobilePackage === 'starter' && '$10 USD • Essential Logo'}
                  {selectedMobilePackage === 'best-seller' && '$30 USD • Logo + Social Launch Kit'}
                  {selectedMobilePackage === 'complete-brand' && '$70 USD • Complete Visual Identity Foundation'}
                  {selectedMobilePackage === 'grand-slam' && '$899 USD • Complete Brand Launch System'}
                </p>
              </div>

              <button
                onClick={() => onSelectPackage(selectedMobilePackage)}
                className="w-full py-2.5 bg-neutral-900 hover:bg-black text-white font-bold text-xs rounded-xl shadow transition-colors cursor-pointer"
              >
                Choose
              </button>
            </div>

            {/* List of Features for Selected Package */}
            <div className="space-y-3">
              {COMPARISON_ROWS.map((row, idx) => {
                let val: string | boolean = false;
                if (selectedMobilePackage === 'starter') val = row.starter;
                if (selectedMobilePackage === 'best-seller') val = row.bestSeller;
                if (selectedMobilePackage === 'complete-brand') val = row.completeBrand;
                if (selectedMobilePackage === 'grand-slam') val = row.grandSlam;

                const isIncluded = val !== false;

                return (
                  <div
                    key={idx}
                    className={`flex items-center justify-between p-2.5 rounded-lg text-xs ${
                      isIncluded ? 'bg-neutral-50 border border-neutral-100' : 'opacity-40'
                    }`}
                  >
                    <span className="font-medium text-neutral-800">{row.feature}</span>
                    <span className="font-bold">
                      {typeof val === 'boolean' ? (
                        val ? (
                          <span className="text-emerald-700 font-bold">✓ Included</span>
                        ) : (
                          <span className="text-neutral-400">— Not Included</span>
                        )
                      ) : (
                        <span className="text-neutral-900">{val}</span>
                      )}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* FULL COMPARISON TABLE (Desktop view & Mobile Scrollable Mode) */}
      <div
        className={`${
          viewMode === 'cards' ? 'hidden md:block' : 'block'
        } bg-white rounded-2xl border border-neutral-200/90 shadow-lg overflow-hidden`}
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[720px] sm:min-w-[800px]">
            {/* Table Header */}
            <thead>
              <tr className="border-b border-neutral-200 bg-neutral-50/90">
                
                {/* Feature Column Header */}
                <th className="p-4 sm:p-5 text-xs font-extrabold uppercase tracking-wider text-neutral-500 w-2/6 sticky left-0 bg-neutral-50 z-20 border-r border-neutral-200/60">
                  Feature
                </th>

                {/* Starter */}
                <th className="p-4 sm:p-5 text-center w-1/6">
                  <div className="font-extrabold text-neutral-900 text-base sm:text-lg">Starter</div>
                  <div className="text-xs font-bold text-neutral-500">$10</div>
                </th>

                {/* Professional */}
                <th className="p-4 sm:p-5 text-center w-1/6">
                  <div className="font-extrabold text-neutral-900 text-base sm:text-lg">Professional</div>
                  <div className="text-xs font-bold text-neutral-500">$30</div>
                </th>

                {/* Brand Identity */}
                <th className="p-4 sm:p-5 text-center w-1/6">
                  <div className="font-extrabold text-neutral-900 text-base sm:text-lg">Brand Identity</div>
                  <div className="text-xs font-bold text-neutral-500">$70</div>
                </th>

                {/* Grand Slam */}
                <th className="p-4 sm:p-5 text-center w-1/6 bg-neutral-950 text-white relative">
                  <div className="inline-flex items-center gap-1 text-[10px] font-black uppercase text-neutral-950 bg-amber-400 px-2 py-0.5 rounded-full mb-1">
                    <Crown className="w-2.5 h-2.5" /> Full System
                  </div>
                  <div className="font-extrabold text-white text-base sm:text-lg">Grand Slam</div>
                  <div className="text-xs font-bold text-amber-400">$899</div>
                </th>

              </tr>
            </thead>

            {/* Table Body Categorized */}
            <tbody className="divide-y divide-neutral-100 text-xs sm:text-sm">
              {categories.map((category) => {
                const categoryRows = COMPARISON_ROWS.filter((r) => (r.category || 'General') === category);

                return (
                  <React.Fragment key={category}>
                    {/* Category Divider Header */}
                    <tr className="bg-neutral-100/70 border-y border-neutral-200/80">
                      <td
                        colSpan={5}
                        className="py-2.5 px-4 sm:px-5 text-[11px] font-black uppercase tracking-widest text-neutral-600 bg-neutral-100/80 sticky left-0 z-10"
                      >
                        {category}
                      </td>
                    </tr>

                    {/* Category Feature Rows */}
                    {categoryRows.map((row, idx) => (
                      <tr
                        key={idx}
                        className="hover:bg-neutral-50/80 transition-colors group"
                      >
                        {/* Feature Label */}
                        <td className="p-3.5 sm:p-4 font-semibold text-neutral-800 sticky left-0 bg-white group-hover:bg-neutral-50/80 z-10 border-r border-neutral-200/60 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.05)]">
                          {row.feature}
                        </td>

                        {/* Starter */}
                        <td className="p-3.5 sm:p-4 text-center text-neutral-700">
                          {renderCellValue(row.starter)}
                        </td>

                        {/* Best Seller */}
                        <td className="p-3.5 sm:p-4 text-center text-neutral-700">
                          {renderCellValue(row.bestSeller)}
                        </td>

                        {/* Complete Brand */}
                        <td className="p-3.5 sm:p-4 text-center text-neutral-700">
                          {renderCellValue(row.completeBrand)}
                        </td>

                        {/* Grand Slam (Highlighted Dark Column) */}
                        <td className="p-3.5 sm:p-4 text-center bg-neutral-950/95 text-white font-semibold border-l border-neutral-800">
                          {renderCellValue(row.grandSlam, true)}
                        </td>
                      </tr>
                    ))}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Bottom Helper Notice */}
        <div className="p-4 bg-neutral-50 border-t border-neutral-200 text-center text-xs text-neutral-500 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>
            💡 All packages include 100% vector master files & complete commercial usage rights upon final delivery.
          </span>
          <a href="#faq" className="font-bold text-neutral-900 hover:underline flex items-center gap-1">
            <span>Read Revision & Copyright FAQs</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>
    </section>
  );
};
