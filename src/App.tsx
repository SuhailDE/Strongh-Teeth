import React, { useEffect, useState } from 'react';
import { CalendarCheck } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { StatsSection } from './components/StatsSection';
import { TreatmentsSection } from './components/TreatmentsSection';
import { FeaturedWhiteningSection } from './components/FeaturedWhiteningSection';
import { WhyToothMateSection } from './components/WhyToothMateSection';
import { DentistsSection } from './components/DentistsSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { AppointmentSection } from './components/AppointmentSection';
import { EmergencySection } from './components/EmergencySection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import {
  AppointmentSuccessModal,
  DentistModal,
  LegalModal,
  TreatmentModal,
} from './components/Modals';
import type { Dentist, Treatment } from './data/dentalData';

export default function App() {
  const [selectedTreatment, setSelectedTreatment] = useState<string>('Teeth Cleaning');
  const [selectedDentist, setSelectedDentist] = useState<string>('Dr. Sophia Khanna');

  const [activeTreatmentModal, setActiveTreatmentModal] =
    useState<Treatment | null>(null);
  const [activeDentistModal, setActiveDentistModal] = useState<Dentist | null>(
    null
  );
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);
  const [showMobileStickyCta, setShowMobileStickyCta] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowMobileStickyCta(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBookTreatment = (treatmentTitle: string) => {
    setSelectedTreatment(treatmentTitle);
    scrollToSection('book-appointment');
  };

  const handleBookDentist = (dentistName: string) => {
    setSelectedDentist(dentistName);
    scrollToSection('book-appointment');
  };

  const handleBookUrgent = () => {
    setSelectedTreatment('Emergency Dental Care');
    scrollToSection('book-appointment');
  };

  return (
    <div className="min-h-screen bg-[#EAF6FF] text-[#10243B] overflow-x-clip pb-14 md:pb-0">
      <Navbar
        onBookClick={() => scrollToSection('book-appointment')}
        onEmergencyClick={() => scrollToSection('emergency')}
      />

      <main>
        <HeroSection
          onBookClick={() => scrollToSection('book-appointment')}
          onExploreClick={() => scrollToSection('treatments')}
        />

        <StatsSection />

        <TreatmentsSection
          onSelectTreatment={setActiveTreatmentModal}
          onBookTreatment={handleBookTreatment}
        />

        <FeaturedWhiteningSection
          onBookWhitening={() => handleBookTreatment('Teeth Whitening')}
        />

        <WhyToothMateSection />

        <DentistsSection
          onViewProfile={setActiveDentistModal}
          onBookDentist={handleBookDentist}
        />

        <HowItWorksSection />

        <BeforeAfterSection />

        <TestimonialsSection />

        <AppointmentSection
          selectedTreatment={selectedTreatment}
          selectedDentist={selectedDentist}
          onSuccessSubmit={() => setShowSuccessModal(true)}
        />

        <EmergencySection onBookUrgent={handleBookUrgent} />

        <FaqSection />

        <ContactSection />
      </main>

      <Footer
        onOpenLegal={setLegalModal}
        onSelectTreatment={handleBookTreatment}
      />

      {/* Compact Sticky Mobile Appointment CTA (combined height with navbar <= 15% viewport) */}
      {showMobileStickyCta && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/80 bg-white/85 px-4 py-2 backdrop-blur-xl shadow-[0_-10px_28px_rgba(16,36,59,0.1)] md:hidden">
          <button
            type="button"
            onClick={() => scrollToSection('book-appointment')}
            className="btn-toothmate flex h-11 w-full items-center justify-center gap-2 rounded-2xl text-sm font-semibold text-white cursor-pointer"
          >
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            <span>Book Appointment</span>
          </button>
        </div>
      )}

      {/* Modals */}
      <TreatmentModal
        treatment={activeTreatmentModal}
        onClose={() => setActiveTreatmentModal(null)}
        onBook={handleBookTreatment}
      />

      <DentistModal
        dentist={activeDentistModal}
        onClose={() => setActiveDentistModal(null)}
        onBook={handleBookDentist}
      />

      <AppointmentSuccessModal
        open={showSuccessModal}
        onDone={() => setShowSuccessModal(false)}
        onBookAnother={() => {
          setShowSuccessModal(false);
          scrollToSection('book-appointment');
        }}
      />

      <LegalModal type={legalModal} onClose={() => setLegalModal(null)} />
    </div>
  );
}
