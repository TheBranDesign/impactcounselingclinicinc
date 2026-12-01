import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  CheckCircle2,
  X,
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
  const assetBase = import.meta.env.BASE_URL;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedService) {
        onSelectService(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedService, onSelectService]);

  const byId = (id: string) => SERVICES.find((s) => s.id === id)!;

  const fct = byId('family-centered-treatment');
  const individual = byId('individual-therapy');
  const marriage = byId('marriage-and-family-therapy');
  const child = byId('child-and-youth-services');
  const behavioral = byId('behavioral-services');
  const medication = byId('medication-management');
  const group = byId('group-therapy');
  const crisis = byId('crisis-services');

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative overflow-hidden bg-[#246B70] text-white py-20 sm:py-28"
    >
      {/* Ambient Background Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[420px] h-[420px] rounded-full bg-[#B9DAD4]/15 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-20 w-[380px] h-[380px] rounded-full bg-[#142D3B]/45 blur-[100px]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16"
        >
          <div className="max-w-2xl space-y-4">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#D69A78]" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B9DAD4]">
                Our Services
              </span>
            </div>
            <h2
              id="services-heading"
              className="text-3xl sm:text-4xl lg:text-[2.8rem] font-semibold text-white leading-tight"
            >
              Thoughtful Care Across Every{' '}
              <span className="font-editorial italic font-medium text-[#B9DAD4] text-[1.08em]">
                Stage of Life.
              </span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#B9DAD4]/90 max-w-md leading-relaxed">
            Explore our eight specialized counseling and behavioral health
            services—including Intensive In-Home care. Select any service to
            view full details.
          </p>
        </motion.div>

        {/* Editorial Bento Grid (Asymmetric sizes & treatments) */}
        <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-5">
          {/* 1. Large Featured Photo Card: Family Centered Treatment (Intensive In-Home) */}
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            onClick={() => onSelectService(fct)}
            className="group relative md:col-span-6 lg:col-span-7 min-h-[340px] sm:min-h-[380px] rounded-[2rem] overflow-hidden text-left border border-white/20 shadow-xl cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D69A78]"
          >
            <img
              src={`${assetBase}images/therapy-37.jpg`}
              alt="Family Centered Treatment and Intensive In-Home Services"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#142D3B] via-[#142D3B]/65 to-[#142D3B]/20" />

            <div className="relative h-full flex flex-col justify-between p-6 sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-md border border-white/20 px-3.5 py-1.5 text-xs font-semibold text-white">
                  <ServiceIcon
                    name={fct.iconName}
                    className="w-3.5 h-3.5 text-[#D69A78]"
                  />
                  <span>Intensive In-Home Services</span>
                </span>
                <span className="w-10 h-10 rounded-full bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center text-white group-hover:bg-[#D69A78] group-hover:text-[#142D3B] transition-colors">
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>

              <div className="max-w-lg space-y-2.5 pt-16">
                <h3 className="text-2xl sm:text-3xl font-semibold text-white">
                  {fct.title}
                </h3>
                <p className="text-sm sm:text-base text-[#B9DAD4] leading-relaxed">
                  {fct.shortDescription}
                </p>
              </div>
            </div>
          </motion.button>

          {/* 2. Tall Photo Card: Individual Therapy */}
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            onClick={() => onSelectService(individual)}
            className="group relative md:col-span-6 lg:col-span-5 min-h-[340px] sm:min-h-[380px] rounded-[2rem] overflow-hidden text-left border border-white/20 shadow-xl cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D69A78]"
          >
            <img
              src={`${assetBase}images/therapy-43.jpg`}
              alt="Individual Therapy at Impact Counseling Clinic"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#142D3B] via-[#142D3B]/60 to-transparent" />

            <div className="relative h-full flex flex-col justify-between p-6 sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-md border border-white/20 px-3.5 py-1.5 text-xs font-semibold text-white">
                  <ServiceIcon
                    name={individual.iconName}
                    className="w-3.5 h-3.5 text-[#D69A78]"
                  />
                  <span>One-on-One Support</span>
                </span>
                <span className="w-10 h-10 rounded-full bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center text-white group-hover:bg-[#D69A78] group-hover:text-[#142D3B] transition-colors">
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>

              <div className="space-y-2 pt-16">
                <h3 className="text-2xl font-semibold text-white">
                  {individual.title}
                </h3>
                <p className="text-sm text-[#B9DAD4] leading-relaxed">
                  {individual.shortDescription}
                </p>
              </div>
            </div>
          </motion.button>

          {/* 3-5. Crisp Light Ivory Editorial Cards */}
          {[marriage, child, behavioral].map((service, idx) => (
            <motion.button
              key={service.id}
              type="button"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: 0.06 * idx }}
              onClick={() => onSelectService(service)}
              className="group md:col-span-2 lg:col-span-4 rounded-[1.75rem] bg-[#F4EFE7] text-[#25343A] p-6 sm:p-7 text-left border border-white/40 shadow-lg hover:-translate-y-1 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D69A78]"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="p-3 rounded-2xl bg-[#142D3B] text-[#B9DAD4] group-hover:bg-[#246B70] group-hover:text-white transition-colors">
                    <ServiceIcon name={service.iconName} className="w-5 h-5" />
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#246B70] transition-transform duration-200 group-hover:translate-x-1" />
                </div>
                <h3 className="text-xl font-semibold text-[#142D3B]">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#25343A]/80 leading-relaxed">
                  {service.shortDescription}
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-[#25343A]/10 text-xs font-semibold uppercase tracking-wider text-[#246B70]">
                Explore Service
              </div>
            </motion.button>
          ))}

          {/* 6-8. Frosted Glass Cards on Deep Ocean Teal */}
          {[medication, group, crisis].map((service, idx) => {
            const isCrisis = service.id === 'crisis-services';
            return (
              <motion.button
                key={service.id}
                type="button"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: 0.06 * idx }}
                onClick={() => onSelectService(service)}
                className={`group md:col-span-2 lg:col-span-4 rounded-[1.75rem] p-6 sm:p-7 text-left backdrop-blur-xl transition-all duration-300 flex flex-col justify-between cursor-pointer hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D69A78] ${
                  isCrisis
                    ? 'bg-[#142D3B]/75 border border-[#D69A78]/45 hover:bg-[#142D3B]/90'
                    : 'bg-white/10 border border-white/20 hover:bg-white/18'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div
                      className={`p-3 rounded-2xl transition-colors ${
                        isCrisis
                          ? 'bg-[#D69A78] text-[#142D3B]'
                          : 'bg-white/15 text-[#B9DAD4] group-hover:bg-[#D69A78] group-hover:text-[#142D3B]'
                      }`}
                    >
                      <ServiceIcon
                        name={service.iconName}
                        className="w-5 h-5"
                      />
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#B9DAD4] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#B9DAD4] leading-relaxed">
                    {service.shortDescription}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-white/15 text-xs font-semibold uppercase tracking-wider text-[#D69A78]">
                  Learn More
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Frosted-Glass Service Detail Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#142D3B]/75 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-service-title"
            onClick={() => onSelectService(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-2xl rounded-[2rem] bg-[#F4EFE7] text-[#25343A] border border-white/60 shadow-2xl p-6 sm:p-9 max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => onSelectService(null)}
                aria-label="Close service details"
                className="absolute top-5 right-5 p-2.5 rounded-full bg-white/80 text-[#25343A] hover:bg-white shadow-xs transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-4 mb-5 pr-12">
                <div className="p-3.5 rounded-2xl bg-[#142D3B] text-[#D69A78]">
                  <ServiceIcon
                    name={selectedService.iconName}
                    className="w-6 h-6"
                  />
                </div>
                <div>
                  {selectedService.badge && (
                    <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-[#246B70] mb-0.5">
                      {selectedService.badge}
                    </span>
                  )}
                  <h3
                    id="modal-service-title"
                    className="text-2xl sm:text-3xl font-semibold text-[#142D3B]"
                  >
                    {selectedService.title}
                  </h3>
                </div>
              </div>

              <p className="text-base text-[#25343A]/85 leading-relaxed">
                {selectedService.fullDescription}
              </p>

              <div className="mt-6 rounded-2xl bg-white p-5 sm:p-6 border border-[#25343A]/10 space-y-3">
                <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#246B70]">
                  Focus &amp; Approach
                </h4>
                <ul className="space-y-2.5">
                  {selectedService.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#25343A]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#246B70] shrink-0 mt-0.5" />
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
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#142D3B] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#246B70] transition-colors cursor-pointer"
                >
                  <CalendarCheck className="w-4 h-4 text-[#D69A78]" />
                  <span>Request an Appointment</span>
                </button>

                <a
                  href={selectedService.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#25343A]/20 bg-white px-5 py-3.5 text-sm font-medium text-[#142D3B] hover:bg-[#B9DAD4]/25 transition-colors"
                >
                  <span>View Official Service Page</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
