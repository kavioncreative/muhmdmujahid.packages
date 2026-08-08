import React, { useState, useEffect } from 'react';
import { HeaderNav } from './components/HeaderNav';
import { PricingHero } from './components/PricingHero';
import { PricingCards } from './components/PricingCards';
import { GrandSlamOffer } from './components/GrandSlamOffer';
import { ComparisonTable } from './components/ComparisonTable';
import { DesignStyles } from './components/DesignStyles';
import { MeetDesigner } from './components/MeetDesigner';
import { FAQSection } from './components/FAQSection';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { OrderModal } from './components/OrderModal';
import { PRIMARY_PACKAGES, PricingPackage } from './data/pricingData';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<PricingPackage | 'grand-slam' | 'consultation' | null>(null);

  useEffect(() => {
    if (window.location.hash === '#faq' || !window.location.hash || window.location.hash === '#') {
      window.history.replaceState(null, '', '#packages');
    }
  }, []);

  const handleSelectPackage = (pkg: PricingPackage) => {
    setSelectedPackage(pkg);
    setModalOpen(true);
  };

  const handleSelectGrandSlam = () => {
    setSelectedPackage('grand-slam');
    setModalOpen(true);
  };

  const handleSelectPackageById = (pkgId: string) => {
    if (pkgId === 'grand-slam') {
      setSelectedPackage('grand-slam');
    } else {
      const found = PRIMARY_PACKAGES.find((p) => p.id === pkgId);
      if (found) {
        setSelectedPackage(found);
      }
    }
    setModalOpen(true);
  };

  const handleOpenConsultation = () => {
    setSelectedPackage('consultation');
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-neutral-900 flex flex-col selection:bg-neutral-900 selection:text-white">
      
      {/* Sticky Header Navigation */}
      <HeaderNav onOpenConsultation={handleOpenConsultation} />

      {/* Main Container */}
      <main className="flex-1">
        {/* 1. Hero Section */}
        <PricingHero />

        {/* 2. Three Primary Pricing Cards */}
        <PricingCards onSelectPackage={handleSelectPackage} />

        {/* 3. Grand Slam Offer (Full-width section directly below 3 cards) */}
        <GrandSlamOffer onSelectGrandSlam={handleSelectGrandSlam} />

        {/* 4. Package Comparison Table */}
        <ComparisonTable onSelectPackage={handleSelectPackageById} />

        {/* 5. Styles I Work With (Design Expertise Showcase + Dark Portfolio CTA) */}
        <DesignStyles />

        {/* 6. Meet M. Mujahid (Personal Freelancer Intro) */}
        <MeetDesigner />

        {/* 7. FAQ Section */}
        <FAQSection onOpenConsultation={handleOpenConsultation} />

        {/* 8. Simple Final CTA Section */}
        <FinalCTA onOpenConsultation={handleOpenConsultation} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive Brief/Order Modal */}
      <OrderModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        selectedPackage={selectedPackage}
      />

    </div>
  );
}
