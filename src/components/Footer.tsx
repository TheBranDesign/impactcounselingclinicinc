import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { CLINIC_INFO, SERVICES, type ServiceItem } from '../data/clinicData';

interface FooterProps {
  onSelectService: (service: ServiceItem) => void;
}

export function Footer({ onSelectService }: FooterProps) {
  const assetBase = import.meta.env.BASE_URL;

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#142D3B] text-[#B9DAD4] border-t border-white/10 pb-20 lg:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <img
              src={`${assetBase}images/logo-white.webp`}
              alt="Impact Counseling Clinic"
              className="h-14 w-auto object-contain"
            />
            <p className="text-sm leading-relaxed text-[#B9DAD4]/90 max-w-sm">
              Impact Counseling Clinic is a space where compassion meets
              expertise, guiding individuals and families toward personal growth
              and lasting positive change in Glenwood and Dierks, Arkansas.
            </p>
            <div className="pt-1">
              <a
                href={CLINIC_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-xs font-medium text-white hover:bg-white/10 transition-colors"
              >
                <span>Follow on Facebook</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#D69A78]" />
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-white">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="#top"
                  onClick={(e) => {
                    e.preventDefault();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToSection('about')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToSection('services')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Our Services
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToSection('crisis-support')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Crisis Support
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToSection('contact')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-white">
              Our Services
            </h3>
            <ul className="space-y-2 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => {
                      scrollToSection('services');
                      onSelectService(service);
                    }}
                    className="text-left hover:text-white transition-colors cursor-pointer"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-white">
              Contact Details
            </h3>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D69A78] shrink-0 mt-0.5" />
                <div>
                  <span className="block font-medium text-white">
                    Glenwood Office (Main)
                  </span>
                  <span>{CLINIC_INFO.mainOffice.fullAddress}</span>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D69A78] shrink-0 mt-0.5" />
                <div>
                  <span className="block font-medium text-white">
                    Dierks Office (By Appointment Only)
                  </span>
                  <span>{CLINIC_INFO.secondaryOffice.fullAddress}</span>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#D69A78] shrink-0" />
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="hover:text-white transition-colors"
                >
                  {CLINIC_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#D69A78] shrink-0" />
                <a
                  href={CLINIC_INFO.emailHref}
                  className="hover:text-white transition-colors text-[13px] break-words"
                >
                  {CLINIC_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 pt-7 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#B9DAD4]/80">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-2">
            <span>
              &copy; {new Date().getFullYear()} Impact Counseling Clinic. All
              rights reserved.
            </span>
            <span aria-hidden="true">&bull;</span>
            <a
              href={CLINIC_INFO.privacyPolicyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white underline transition-colors"
            >
              Privacy Policy
            </a>
          </div>
          <p className="text-[11px] text-[#B9DAD4]/65">
            Redesign concept prepared by The Brand Design
          </p>
        </div>
      </div>
    </footer>
  );
}
