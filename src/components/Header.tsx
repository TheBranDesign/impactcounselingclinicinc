import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CalendarCheck,
  ChevronDown,
  MapPin,
  Menu,
  Phone,
  X,
} from 'lucide-react';
import { CLINIC_INFO, SERVICES, type ServiceItem } from '../data/clinicData';
import { ServiceIcon } from './ServiceIcon';

interface HeaderProps {
  onSelectService: (service: ServiceItem) => void;
  onBookClick: () => void;
}

export function Header({ onSelectService, onBookClick }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const assetBase = import.meta.env.BASE_URL;

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    setServicesOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 inset-x-0 z-40 pointer-events-none">
      {/* Slim Top Utility Strip */}
      <div
        className={`transition-all duration-300 pointer-events-auto ${
          scrolled
            ? 'bg-[#142D3B]/95 backdrop-blur-md border-b border-white/10'
            : 'bg-[#142D3B]/80 backdrop-blur-sm border-b border-white/10'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5 flex items-center justify-between text-[11px] sm:text-xs text-[#B9DAD4]">
          <a
            href={CLINIC_INFO.mainOffice.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-white transition-colors truncate"
          >
            <MapPin className="w-3.5 h-3.5 text-[#D69A78] shrink-0" />
            <span className="truncate">
              Glenwood, AR &amp; Dierks, AR (By Appointment)
            </span>
          </a>
          <a
            href={CLINIC_INFO.phoneHref}
            className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-[#D69A78] transition-colors shrink-0 ml-3"
          >
            <Phone className="w-3.5 h-3.5 text-[#D69A78]" />
            <span>{CLINIC_INFO.phoneDisplay}</span>
          </a>
        </div>
      </div>

      {/* Floating Frosted-Glass Navigation Bar */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-2.5 sm:pt-3 pointer-events-auto">
        <div
          className={`relative flex items-center justify-between h-16 sm:h-[72px] px-4 sm:px-6 rounded-2xl transition-all duration-300 ${
            scrolled
              ? 'bg-white/90 backdrop-blur-xl shadow-[0_12px_40px_-10px_rgba(20,45,59,0.2)] border border-[#25343A]/10 text-[#25343A]'
              : 'bg-[#142D3B]/60 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.22)] border border-white/15 text-white'
          }`}
        >
          {/* Logo */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2.5 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D69A78]"
            aria-label="Impact Counseling Clinic Home"
          >
            <img
              src={`${assetBase}images/${
                scrolled ? 'logo-dark-green.webp' : 'logo-white.webp'
              }`}
              alt="Impact Counseling Clinic"
              className="h-10 sm:h-11 w-auto object-contain transition-opacity duration-200"
            />
          </a>

          {/* Desktop Navigation */}
          <nav
            className="hidden lg:flex items-center gap-8"
            aria-label="Main navigation"
          >
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="group relative py-1.5 text-sm font-medium transition-colors"
            >
              <span>Home</span>
              <span className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#D69A78] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left rounded-full" />
            </a>

            <button
              type="button"
              onClick={() => scrollToSection('about')}
              className="group relative py-1.5 text-sm font-medium transition-colors cursor-pointer"
            >
              <span>About</span>
              <span className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#D69A78] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left rounded-full" />
            </button>

            {/* Services Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setServicesOpen((prev) => !prev)}
                aria-expanded={servicesOpen}
                aria-haspopup="true"
                className="group relative inline-flex items-center gap-1.5 py-1.5 text-sm font-medium transition-colors cursor-pointer"
              >
                <span>Our Services</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    servicesOpen ? 'rotate-180' : ''
                  }`}
                />
                <span className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#D69A78] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left rounded-full" />
              </button>

              <AnimatePresence>
                {servicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ duration: 0.18, ease: 'easeOut' }}
                    className="absolute left-1/2 -translate-x-1/2 mt-4 w-[560px] rounded-2xl bg-white/95 backdrop-blur-2xl text-[#25343A] shadow-2xl border border-[#25343A]/10 p-4 grid grid-cols-2 gap-2 z-50"
                  >
                    {SERVICES.map((service) => (
                      <button
                        key={service.id}
                        type="button"
                        onClick={() => {
                          setServicesOpen(false);
                          scrollToSection('services');
                          onSelectService(service);
                        }}
                        className="flex items-start gap-3 p-2.5 rounded-xl text-left hover:bg-[#F4EFE7] transition-colors cursor-pointer group"
                      >
                        <div className="p-2 rounded-lg bg-[#B9DAD4]/35 text-[#246B70] group-hover:bg-[#246B70] group-hover:text-white transition-colors shrink-0">
                          <ServiceIcon
                            name={service.iconName}
                            className="w-4 h-4"
                          />
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-[#142D3B] group-hover:text-[#246B70]">
                            {service.title}
                          </div>
                          <div className="text-xs text-[#25343A]/75 line-clamp-1 mt-0.5">
                            {service.shortDescription}
                          </div>
                        </div>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="group relative py-1.5 text-sm font-medium transition-colors cursor-pointer"
            >
              <span>Contact</span>
              <span className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#D69A78] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left rounded-full" />
            </button>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center">
            <button
              type="button"
              onClick={onBookClick}
              className="inline-flex items-center gap-2 rounded-full bg-[#D69A78] px-5 py-2.5 text-sm font-semibold text-[#142D3B] shadow-sm hover:bg-[#c88865] hover:shadow-md transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#D69A78]"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>Schedule an Appointment</span>
            </button>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className={`lg:hidden p-2 rounded-xl transition-colors cursor-pointer ${
              scrolled
                ? 'text-[#142D3B] hover:bg-[#F4EFE7]'
                : 'text-white hover:bg-white/10'
            }`}
          >
            {mobileOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Full-Screen Frosted Mobile Navigation Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden fixed inset-0 top-[29px] z-50 bg-[#142D3B]/96 backdrop-blur-2xl text-white overflow-y-auto pointer-events-auto"
          >
            <div className="px-5 py-5 flex items-center justify-between border-b border-white/10">
              <img
                src={`${assetBase}images/logo-white.webp`}
                alt="Impact Counseling Clinic"
                className="h-10 w-auto object-contain"
              />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="p-2.5 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="px-5 py-6 space-y-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="block w-full text-left px-4 py-3.5 rounded-2xl text-lg font-medium hover:bg-white/10 transition-colors"
              >
                Home
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('about')}
                className="block w-full text-left px-4 py-3.5 rounded-2xl text-lg font-medium hover:bg-white/10 transition-colors"
              >
                About
              </button>

              <div>
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                  aria-expanded={mobileServicesOpen}
                  className="flex items-center justify-between w-full px-4 py-3.5 rounded-2xl text-lg font-medium hover:bg-white/10 transition-colors"
                >
                  <span>Our Services</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#B9DAD4] transition-transform duration-200 ${
                      mobileServicesOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {mobileServicesOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden pl-4 pr-2 space-y-1 py-1"
                    >
                      {SERVICES.map((service) => (
                        <button
                          key={service.id}
                          type="button"
                          onClick={() => {
                            setMobileOpen(false);
                            scrollToSection('services');
                            onSelectService(service);
                          }}
                          className="flex items-center gap-3 w-full text-left px-3 py-2.5 rounded-xl text-sm text-[#B9DAD4] hover:bg-white/10 hover:text-white transition-colors"
                        >
                          <ServiceIcon
                            name={service.iconName}
                            className="w-4 h-4 text-[#D69A78]"
                          />
                          <span>{service.title}</span>
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="block w-full text-left px-4 py-3.5 rounded-2xl text-lg font-medium hover:bg-white/10 transition-colors"
              >
                Contact
              </button>

              <div className="pt-6 mt-4 border-t border-white/15 space-y-3">
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="flex items-center justify-center gap-2 w-full rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white"
                >
                  <Phone className="w-4 h-4 text-[#D69A78]" />
                  <span>Call {CLINIC_INFO.phoneDisplay}</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onBookClick();
                  }}
                  className="flex items-center justify-center gap-2 w-full rounded-full bg-[#D69A78] px-6 py-3.5 text-sm font-semibold text-[#142D3B]"
                >
                  <CalendarCheck className="w-4 h-4" />
                  <span>Schedule an Appointment</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
