import React, { useState } from 'react';
import { X, Check, Copy, ArrowRight, Sparkles, Crown } from 'lucide-react';
import { PricingPackage, GRAND_SLAM_OFFER, FIVERR_URL } from '../data/pricingData';

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPackage: PricingPackage | 'grand-slam' | 'consultation' | null;
}

export const OrderModal: React.FC<OrderModalProps> = ({ isOpen, onClose, selectedPackage }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen || !selectedPackage) return null;

  const isGrandSlam = selectedPackage === 'grand-slam';
  const isConsultation = selectedPackage === 'consultation';
  const pkgObj = typeof selectedPackage === 'object' ? selectedPackage : null;

  const getPackageDetails = () => {
    if (isGrandSlam) {
      return {
        displayName: 'GRAND SLAM',
        subtitle: GRAND_SLAM_OFFER.title,
        price: `$${GRAND_SLAM_OFFER.price}`,
        message: "Hi M. Mujahid, I'd like to get started with the Grand Slam package ($899).",
        isGrandSlam: true,
      };
    }
    if (isConsultation) {
      return {
        displayName: 'CONSULTATION',
        subtitle: 'Ask M. Mujahid a Question',
        price: 'Free',
        message: "Hi M. Mujahid, I have a question about my project and would like to consult with you.",
        isGrandSlam: false,
      };
    }
    if (pkgObj) {
      if (pkgObj.id === 'starter') {
        return {
          displayName: 'STARTER',
          subtitle: pkgObj.subtitle,
          price: `$${pkgObj.price}`,
          message: "Hi M. Mujahid, I'd like to get started with the Starter package ($10).",
          isGrandSlam: false,
        };
      }
      if (pkgObj.id === 'professional' || pkgObj.id === 'best-seller') {
        return {
          displayName: 'PROFESSIONAL',
          subtitle: pkgObj.subtitle,
          price: `$${pkgObj.price}`,
          message: "Hi M. Mujahid, I'd like to get started with the Best Seller package ($30).",
          isGrandSlam: false,
        };
      }
      if (pkgObj.id === 'brand-identity' || pkgObj.id === 'complete-brand') {
        return {
          displayName: 'BRAND IDENTITY',
          subtitle: pkgObj.subtitle,
          price: `$${pkgObj.price}`,
          message: "Hi M. Mujahid, I'd like to get started with the Complete Brand package ($70).",
          isGrandSlam: false,
        };
      }
      return {
        displayName: pkgObj.name.toUpperCase(),
        subtitle: pkgObj.subtitle,
        price: `$${pkgObj.price}`,
        message: `Hi M. Mujahid, I'd like to get started with the ${pkgObj.name} package ($${pkgObj.price}).`,
        isGrandSlam: false,
      };
    }
    return {
      displayName: 'PACKAGE',
      subtitle: '',
      price: '',
      message: "Hi M. Mujahid, I'd like to get started with a package.",
      isGrandSlam: false,
    };
  };

  const details = getPackageDetails();

  const handleCopyOnly = async () => {
    try {
      await navigator.clipboard.writeText(details.message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const handleCopyAndOpenFiverr = async () => {
    try {
      await navigator.clipboard.writeText(details.message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
    window.open(FIVERR_URL, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative border border-neutral-200/90 max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-neutral-400 hover:text-neutral-900 hover:bg-neutral-100 transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-5">
          {/* Header area */}
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-100 text-neutral-800 text-[11px] font-extrabold uppercase tracking-wider mb-2.5">
              {details.isGrandSlam ? (
                <>
                  <Crown className="w-3.5 h-3.5 text-amber-500" />
                  <span>Grand Slam Offer</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5 text-neutral-600" />
                  <span>Quick Start Order</span>
                </>
              )}
            </div>

            <div className="flex items-baseline justify-between gap-4">
              <div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight uppercase">
                  {details.displayName}
                </h3>
                {details.subtitle && (
                  <p className="text-xs text-neutral-500 font-medium mt-0.5">
                    {details.subtitle}
                  </p>
                )}
              </div>
              <span className="text-2xl sm:text-3xl font-black text-neutral-900 shrink-0">
                {details.price}
              </span>
            </div>
          </div>

          {/* Instruction */}
          <p className="text-xs sm:text-sm font-semibold text-neutral-700">
            Copy the message below and send it to me on Fiverr:
          </p>

          {/* Predefined Message Box */}
          <div className="relative bg-neutral-50 rounded-2xl p-4 sm:p-5 border border-neutral-200/90">
            <p className="text-sm sm:text-base font-medium text-neutral-900 leading-relaxed pr-8 select-all">
              "{details.message}"
            </p>
            <button
              onClick={handleCopyOnly}
              className="absolute top-3.5 right-3.5 p-1.5 rounded-lg text-neutral-400 hover:text-neutral-900 hover:bg-neutral-200/60 transition-colors cursor-pointer"
              title="Copy message"
            >
              {copied ? (
                <Check className="w-4 h-4 text-emerald-600 stroke-[3]" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
            </button>
          </div>

          {/* Copy confirmation state */}
          {copied && (
            <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 py-1.5 px-3 rounded-lg border border-emerald-200/80 animate-in fade-in duration-150">
              <Check className="w-4 h-4 stroke-[3]" />
              <span>Message copied ✓</span>
            </div>
          )}

          {/* CTAs */}
          <div className="space-y-2.5">
            <button
              onClick={handleCopyAndOpenFiverr}
              className="w-full py-3.5 sm:py-4 bg-neutral-900 hover:bg-black text-white font-extrabold text-sm sm:text-base rounded-2xl transition-all shadow-md active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Copy Message & Open Fiverr →</span>
            </button>

            <button
              onClick={handleCopyOnly}
              className="w-full py-2.5 sm:py-3 bg-white hover:bg-neutral-50 text-neutral-800 font-bold text-xs sm:text-sm rounded-xl border border-neutral-200 transition-colors cursor-pointer flex items-center justify-center gap-1.5"
            >
              <Copy className="w-3.5 h-3.5 text-neutral-500" />
              <span>{copied ? 'Message Copied ✓' : 'Copy Message'}</span>
            </button>
          </div>

          {/* HOW IT WORKS */}
          <div className="pt-3 border-t border-neutral-100 space-y-2.5">
            <h4 className="text-[11px] font-extrabold text-neutral-400 uppercase tracking-widest">
              HOW IT WORKS
            </h4>
            <ol className="space-y-2 text-xs text-neutral-600 font-medium">
              <li className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-neutral-100 text-neutral-800 font-extrabold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                  1
                </span>
                <span>Copy the message</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-neutral-100 text-neutral-800 font-extrabold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                  2
                </span>
                <span>Open our chat on Fiverr and send it to me.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-neutral-100 text-neutral-800 font-extrabold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                  3
                </span>
                <span>You'll receive a custom offer / next steps within 5–10 minutes. It's that simple.</span>
              </li>
            </ol>
          </div>

        </div>
      </div>
    </div>
  );
};

