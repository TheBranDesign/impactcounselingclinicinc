import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ArrowUp, CalendarCheck, Phone } from 'lucide-react';
import { CLINIC_INFO, type ServiceItem } from './data/clinicData';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { TrustIntroSection } from './components/TrustIntroSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { AboutSection } from './components/AboutSection';
import { CrisisSupportSection } from './components/CrisisSupportSection';
import { AppointmentCtaSection } from './components/AppointmentCtaSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export function App() {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(
    null
  );
  const [prefilledTopic, setPrefilledTopic] = useState<string | undefined>(
    undefined
  );
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 500);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToContact = (topic?: string) => {
    if (topic) {
      setPrefilledTopic(topic);
    }
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => {
        const nameInput = document.getElementById('fullName');
        nameInput?.focus({ preventScroll: true });
      }, 500);
    }
  };

  const scrollToServices = () => {
    const el = document.getElementById('services');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F4EFE7] text-[#25343A]">
        <Header
          onSelectService={(service) => setSelectedService(service)}
          onBookClick={() => scrollToContact()}
        />

        <main className="flex-1">
          <HeroSection
            onBookClick={() => scrollToContact()}
            onExploreServices={scrollToServices}
          />
          <TrustIntroSection />
          <ServicesSection
            selectedService={selectedService}
            onSelectService={setSelectedService}
            onRequestAppointment={(serviceTitle) =>
              scrollToContact(serviceTitle)
            }
          />
          <WhyChooseSection />
          <AboutSection />
          <CrisisSupportSection />
          <AppointmentCtaSection onBookClick={() => scrollToContact()} />
          <ContactSection prefilledTopic={prefilledTopic} />
        </main>

        <Footer onSelectService={(service) => setSelectedService(service)} />

        {/* Discreet Mobile Bottom Bar */}
        <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-[#142D3B]/95 backdrop-blur-xl border-t border-white/15 px-3 py-2.5 flex items-center gap-2.5 shadow-2xl">
          <a
            href={CLINIC_INFO.phoneHref}
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full border border-white/25 bg-white/10 py-2.5 px-3 text-xs font-semibold text-white"
          >
            <Phone className="w-3.5 h-3.5 text-[#D69A78]" />
            <span>Call Clinic</span>
          </a>
          <button
            type="button"
            onClick={() => scrollToContact()}
            className="flex-[1.5] inline-flex items-center justify-center gap-1.5 rounded-full bg-[#D69A78] py-2.5 px-4 text-xs font-semibold text-[#142D3B]"
          >
            <CalendarCheck className="w-3.5 h-3.5" />
            <span>Request Appointment</span>
          </button>
        </div>

        {/* Back to Top Button (Desktop) */}
        {showBackToTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="hidden lg:flex fixed bottom-6 right-6 z-30 items-center justify-center w-11 h-11 rounded-full bg-[#142D3B] text-white border border-white/20 shadow-xl hover:bg-[#246B70] transition-all cursor-pointer"
          >
            <ArrowUp className="w-5 h-5 text-[#D69A78]" />
          </button>
        )}
      </div>
    </MotionConfig>
  );
}

export default App;
