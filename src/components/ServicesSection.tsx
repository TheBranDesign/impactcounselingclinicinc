import { useEffect } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  X,
  CalendarCheck,
} from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/clinicData';
import { ServiceIcon } from './ServiceIcon';

interface ServicesSectionProps {
  selectedService: ServiceItem | null;
  onSelectService: (service: ServiceItem | null) => void;
  onRequestAppointment: (serviceTitle?: string) => void;
}

export function ServicesSection({
  selectedService,
  onSelectService,
  onRequestAppointment,
}: ServicesSectionProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedService) {
        onSelectService(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedService, onSelectService]);

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-[#FAF7F2] py-20 sm:py-26"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl space-y-4 mb-12 sm:mb-16">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.16em] text-[#4A6D62]">
            Our Services
          </span>
          <h2
            id="services-heading"
            className="text-3xl sm:text-4xl font-semibold text-[#1F2928]"
          >
            Counseling &amp; Behavioral Health Services
          </h2>
          <p className="text-base sm:text-lg text-[#4A5755] leading-relaxed">
            Explore our eight core areas of care—including Intensive In-Home
            Services through Family Centered Treatment. Select any service to
            learn more.
          </p>
        </div>

        {/* 8 Service Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES.map((service) => (
            <button
              key={service.id}
              type="button"
              onClick={() => onSelectService(service)}
              className="group relative flex flex-col justify-between text-left rounded-3xl bg-white p-6 border border-[#E5DDD0] shadow-xs hover:shadow-md hover:border-[#5E8276]/50 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D3B3A]"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-5">
                  <div className="p-3 rounded-2xl bg-[#EBF2EE] text-[#1D3B3A] group-hover:bg-[#1D3B3A] group-hover:text-white transition-colors duration-200">
                    <ServiceIcon name={service.iconName} className="w-5 h-5" />
                  </div>
                  {service.badge && (
                    <span className="inline-flex items-center rounded-full bg-[#F3EDE2] px-2.5 py-1 text-[11px] font-semibold text-[#1D3B3A]">
                      {service.badge}
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-semibold text-[#1F2928] group-hover:text-[#1D3B3A] transition-colors">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#4A5755] leading-relaxed">
                  {service.shortDescription}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#F3EDE2] flex items-center justify-between text-sm font-semibold text-[#1D3B3A]">
                <span>Learn more</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Service Detail Modal */}
      {selectedService && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#152C2B]/60 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-service-title"
          onClick={() => onSelectService(null)}
        >
          <div
            className="relative w-full max-w-2xl rounded-3xl bg-[#FAF7F2] border border-[#E5DDD0] shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => onSelectService(null)}
              aria-label="Close service details"
              className="absolute top-5 right-5 p-2 rounded-full text-[#4A5755] hover:bg-[#E5DDD0]/60 hover:text-[#1F2928] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3.5 mb-5 pr-10">
              <div className="p-3 rounded-2xl bg-[#1D3B3A] text-white">
                <ServiceIcon
                  name={selectedService.iconName}
                  className="w-6 h-6"
                />
              </div>
              <div>
                {selectedService.badge && (
                  <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#4A6D62] mb-0.5">
                    {selectedService.badge}
                  </span>
                )}
                <h3
                  id="modal-service-title"
                  className="text-2xl font-semibold text-[#1F2928]"
                >
                  {selectedService.title}
                </h3>
              </div>
            </div>

            <p className="text-base text-[#4A5755] leading-relaxed">
              {selectedService.fullDescription}
            </p>

            <div className="mt-6 rounded-2xl bg-white border border-[#E5DDD0] p-5 space-y-3">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-[#4A6D62]">
                Focus &amp; Approach
              </h4>
              <ul className="space-y-2.5">
                {selectedService.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#1F2928]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#4A6D62] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  const title = selectedService.title;
                  onSelectService(null);
                  onRequestAppointment(title);
                }}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1D3B3A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#152C2B] transition-colors cursor-pointer"
              >
                <CalendarCheck className="w-4 h-4" />
                <span>Request an Appointment</span>
              </button>

              <a
                href={selectedService.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#D7E3DC] bg-white px-5 py-3 text-sm font-medium text-[#1D3B3A] hover:bg-[#EBF2EE] transition-colors"
              >
                <span>View Official Service Page</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
