import React, { Suspense, lazy, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { EnquiryModal } from './components/EnquiryModal';
import { FloatingActions } from './components/FloatingActions';
import { LeadsDrawer } from './components/LeadsDrawer';
import { Navbar } from './components/Navbar';
import { SeoSchema } from './components/SeoSchema';
import { PageLoader } from './components/ui/PageLoader';
import { AboutSection } from './sections/AboutSection';
import { FacilitiesSection } from './sections/FacilitiesSection';
import { FaqSection } from './sections/FaqSection';
import { FooterSection } from './sections/FooterSection';
import { HeroSection } from './sections/HeroSection';
import { PlansSection } from './sections/PlansSection';
import { ProgramsSection } from './sections/ProgramsSection';
import { TimetableSection } from './sections/TimetableSection';
import { TipsSection } from './sections/TipsSection';
import { TrainersSection } from './sections/TrainersSection';
import { TrustBarSection } from './sections/TrustBarSection';

// Code-split heavy interactive sections below the fold
const TransformationsSection = lazy(() =>
  import('./sections/TransformationsSection').then((m) => ({
    default: m.TransformationsSection,
  }))
);
const CalculatorsSection = lazy(() =>
  import('./sections/CalculatorsSection').then((m) => ({
    default: m.CalculatorsSection,
  }))
);
const ReviewsSection = lazy(() =>
  import('./sections/ReviewsSection').then((m) => ({
    default: m.ReviewsSection,
  }))
);
const GallerySection = lazy(() =>
  import('./sections/GallerySection').then((m) => ({
    default: m.GallerySection,
  }))
);
const ContactSection = lazy(() =>
  import('./sections/ContactSection').then((m) => ({
    default: m.ContactSection,
  }))
);

function SectionFallback({ id }: { id: string }) {
  return (
    <section
      id={id}
      aria-busy="true"
      className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto"
    >
      <div className="h-64 rounded-xl border border-[#1F2A44] bg-[#111827]/50" />
    </section>
  );
}

export default function App() {
  const [trialModalOpen, setTrialModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string>('Free Trial Visit');

  const openTrialModal = (plan = 'Free Trial Visit') => {
    setSelectedPlan(plan);
    setTrialModalOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0A0F1E] text-[#F7F3EE]">
        <SeoSchema />
        <PageLoader />

        <Navbar onOpenTrial={() => openTrialModal('Free Trial Visit')} />

        <main id="main-content">
          <HeroSection onOpenTrial={() => openTrialModal('Free Trial Visit')} />
          <AboutSectionShell onOpenTrial={openTrialModal} />
        </main>

        <FooterSection />

        <FloatingActions onOpenTrial={() => openTrialModal('Free Trial Visit')} />

        <EnquiryModal
          isOpen={trialModalOpen}
          onClose={() => setTrialModalOpen(false)}
          defaultPlan={selectedPlan}
        />

        <LeadsDrawer />
      </div>
    </MotionConfig>
  );
}

function AboutSectionShell({
  onOpenTrial,
}: {
  onOpenTrial: (plan?: string) => void;
}) {
  return (
    <>
      <TrustBarSection />
      <AboutSection />
      <ProgramsSection
        onSelectProgram={(programTitle) =>
          onOpenTrial(`Free Trial (${programTitle})`)
        }
      />
      <FacilitiesSection />
      <TimetableSection />
      <PlansSection onSelectPlan={(planName) => onOpenTrial(planName)} />
      <TrainersSection />

      <Suspense fallback={<SectionFallback id="transformations" />}>
        <TransformationsSection />
      </Suspense>

      <Suspense fallback={<SectionFallback id="tools" />}>
        <CalculatorsSection
          onRequestPlan={(planLabel) => onOpenTrial(planLabel)}
        />
      </Suspense>

      <Suspense fallback={<SectionFallback id="reviews" />}>
        <ReviewsSection />
      </Suspense>

      <Suspense fallback={<SectionFallback id="gallery" />}>
        <GallerySection />
      </Suspense>

      <FaqSection />
      <TipsSection />

      <Suspense fallback={<SectionFallback id="contact" />}>
        <ContactSection />
      </Suspense>
    </>
  );
}
