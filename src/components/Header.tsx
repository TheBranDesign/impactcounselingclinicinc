import { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  MapPin,
  Menu,
  Phone,
  X,
  CalendarCheck,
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
    const onScroll = () => setScrolled(window.scrollY > 12);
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
    <header className="sticky top-0 z-40 w-full">
      {/* 1. Announcement / Top Bar */}
      <div className="bg-[#1D3B3A] text-[#FAF7F2] text-xs sm:text-sm border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4 flex-wrap">
            <a
              href={CLINIC_INFO.mainOffice.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#E6EFEA] hover:text-white transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 shrink-0 text-[#9CC0B3]" />
              <span>Glenwood, AR &amp; Dierks, AR (By Appointment)</span>
            </a>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={CLINIC_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 font-medium text-white hover:text-[#CFE2D9] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 shrink-0 text-[#9CC0B3]" />
              <span>{CLINIC_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* 2. Main Navigation */}
      <div
        className={`transition-all duration-300 ${
          scrolled
            ? 'bg-[#FAF7F2]/95 backdrop-blur-md shadow-sm border-b border-[#E5DDD0]'
            : 'bg-[#FAF7F2]/90 backdrop-blur-sm border-b border-[#E5DDD0]/60'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D3B3A] rounded-lg"
              aria-label="Impact Counseling Clinic Home"
            >
              <img
                src={`${assetBase}images/logo-dark-green.webp`}
                alt="Impact Counseling Clinic"
                className="h-12 sm:h-14 w-auto object-contain"
              />
            </a>

            {/* Desktop Nav */}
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
                className="text-sm font-medium text-[#1F2928] hover:text-[#1D3B3A] transition-colors"
              >
                Home
              </a>
              <button
                type="button"
                onClick={() => scrollToSection('about')}
                className="text-sm font-medium text-[#1F2928] hover:text-[#1D3B3A] transition-colors cursor-pointer"
              >
                About
              </button>

              {/* Services Dropdown */}
              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setServicesOpen((prev) => !prev)}
                  aria-expanded={servicesOpen}
                  aria-haspopup="true"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1F2928] hover:text-[#1D3B3A] transition-colors cursor-pointer py-2"
                >
                  <span>Our Services</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      servicesOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {servicesOpen && (
                  <div className="absolute left-1/2 -translate-x-1/2 mt-2 w-[540px] rounded-2xl bg-white shadow-xl border border-[#E5DDD0] p-4 grid grid-cols-2 gap-2 z-50">
                    {SERVICES.map((service) => (
                      <button
                        key={service.id}
                        type="button"
                        onClick={() => {
                          setServicesOpen(false);
                          scrollToSection('services');
                          onSelectService(service);
                        }}
                        className="flex items-start gap-3 p-2.5 rounded-xl text-left hover:bg-[#EBF2EE]/70 transition-colors cursor-pointer group"
                      >
                        <div className="p-2 rounded-lg bg-[#EBF2EE] text-[#1D3B3A] group-hover:bg-[#1D3B3A] group-hover:text-white transition-colors shrink-0">
                          <ServiceIcon
                            name={service.iconName}
                            className="w-4 h-4"
                          />
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-[#1F2928] group-hover:text-[#1D3B3A]">
                            {service.title}
                          </div>
                          <div className="text-xs text-[#4A5755] line-clamp-1 mt-0.5">
                            {service.shortDescription}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="text-sm font-medium text-[#1F2928] hover:text-[#1D3B3A] transition-colors cursor-pointer"
              >
                Contact
              </button>
            </nav>

            {/* Desktop Primary CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex items-center gap-2 rounded-full bg-[#1D3B3A] px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#152C2B] transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1D3B3A]"
              >
                <CalendarCheck className="w-4 h-4" />
                <span>Schedule an Appointment</span>
              </button>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              className="lg:hidden p-2.5 rounded-xl text-[#1D3B3A] hover:bg-[#EBF2EE] transition-colors cursor-pointer"
            >
              {mobileOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-[#FAF7F2] border-t border-[#E5DDD0] shadow-lg max-h-[calc(100vh-7rem)] overflow-y-auto">
            <div className="px-4 py-5 space-y-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="block w-full text-left px-3 py-2.5 rounded-xl text-base font-medium text-[#1F2928] hover:bg-[#EBF2EE]"
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('about')}
                className="block w-full text-left px-3 py-2.5 rounded-xl text-base font-medium text-[#1F2928] hover:bg-[#EBF2EE]"
              >
                About
              </button>

              <div>
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                  aria-expanded={mobileServicesOpen}
                  className="flex items-center justify-between w-full px-3 py-2.5 rounded-xl text-base font-medium text-[#1F2928] hover:bg-[#EBF2EE]"
                >
                  <span>Our Services</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      mobileServicesOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {mobileServicesOpen && (
                  <div className="pl-3 pr-1 py-1 space-y-1">
                    {SERVICES.map((service) => (
                      <button
                        key={service.id}
                        type="button"
                        onClick={() => {
                          setMobileOpen(false);
                          scrollToSection('services');
                          onSelectService(service);
                        }}
                        className="flex items-center gap-2.5 w-full text-left px-3 py-2 rounded-lg text-sm text-[#4A5755] hover:bg-[#EBF2EE] hover:text-[#1D3B3A]"
                      >
                        <ServiceIcon
                          name={service.iconName}
                          className="w-4 h-4 text-[#4A6D62]"
                        />
                        <span>{service.title}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="block w-full text-left px-3 py-2.5 rounded-xl text-base font-medium text-[#1F2928] hover:bg-[#EBF2EE]"
              >
                Contact
              </button>

              <div className="pt-3 border-t border-[#E5DDD0] space-y-3">
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="flex items-center justify-center gap-2 w-full rounded-full border border-[#1D3B3A]/30 px-5 py-3 text-sm font-semibold text-[#1D3B3A]"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call {CLINIC_INFO.phoneDisplay}</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onBookClick();
                  }}
                  className="flex items-center justify-center gap-2 w-full rounded-full bg-[#1D3B3A] px-5 py-3 text-sm font-semibold text-white"
                >
                  <CalendarCheck className="w-4 h-4" />
                  <span>Schedule an Appointment</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
