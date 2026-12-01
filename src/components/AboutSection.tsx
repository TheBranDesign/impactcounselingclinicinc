import { motion } from 'framer-motion';
import { Compass, Eye, Phone } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

export function AboutSection() {
  const assetBase = import.meta.env.BASE_URL;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden bg-white py-20 sm:py-28 border-y border-[#25343A]/8"
    >
      {/* Subtle decorative aqua accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-80 h-80 rounded-full bg-[#B9DAD4]/25 blur-[90px]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Editorial Copy & Frosted Mission/Vision Panel */}
          <div className="lg:col-span-7 space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="space-y-4"
            >
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-[#D69A78]" aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#246B70]">
                  About the Clinic
                </span>
              </div>
              <h2
                id="about-heading"
                className="text-3xl sm:text-4xl lg:text-[2.7rem] font-semibold text-[#142D3B] leading-tight"
              >
                Where Compassion Meets{' '}
                <span className="font-editorial italic font-medium text-[#246B70] text-[1.08em]">
                  Dedicated Care
                </span>{' '}
                in Arkansas
              </h2>
              <p className="text-base sm:text-lg text-[#25343A]/85 leading-relaxed">
                At Impact Counseling Clinic in Glenwood, AR, we are dedicated to
                providing compassionate, comprehensive mental health services to
                individuals, families, and children in our community. Our
                therapists tailor our approach to your unique needs in a warm,
                welcoming environment.
              </p>
            </motion.div>

            {/* Frosted-Glass Mission & Vision Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5 }}
                className="rounded-3xl bg-[#F4EFE7]/85 backdrop-blur-md p-6 border border-[#25343A]/10 shadow-sm space-y-3"
              >
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-2xl bg-[#142D3B] text-[#D69A78]">
                  <Compass className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-[#142D3B]">
                  Our Mission
                </h3>
                <p className="text-sm text-[#25343A]/85 leading-relaxed">
                  {CLINIC_INFO.mission}
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: 0.08 }}
                className="rounded-3xl bg-[#F4EFE7]/85 backdrop-blur-md p-6 border border-[#25343A]/10 shadow-sm space-y-3"
              >
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-2xl bg-[#246B70] text-white">
                  <Eye className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-[#142D3B]">
                  Our Vision
                </h3>
                <p className="text-sm text-[#25343A]/85 leading-relaxed">
                  {CLINIC_INFO.vision}
                </p>
              </motion.div>
            </div>

            <div className="pt-1">
              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#246B70] hover:text-[#142D3B] hover:underline transition-colors"
              >
                <Phone className="w-4 h-4 text-[#D69A78]" />
                <span>
                  Questions about our clinic? Call us at{' '}
                  {CLINIC_INFO.phoneDisplay}
                </span>
              </a>
            </div>
          </div>

          {/* Overlapping Image Composition */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -bottom-5 -right-5 w-40 h-40 rounded-full border-2 border-[#D69A78]/40"
              />
              <div className="relative overflow-hidden rounded-[2.25rem] shadow-xl border-4 border-[#F4EFE7] aspect-[4/5] bg-[#F4EFE7]">
                <img
                  src={`${assetBase}images/therapy-41.jpg`}
                  alt="Counselor gesturing warmly during a supportive therapy conversation"
                  loading="lazy"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              {/* Floating Glass Info Pill */}
              <div className="hidden sm:block absolute bottom-6 -left-6 max-w-[240px] rounded-2xl bg-[#142D3B]/90 backdrop-blur-xl border border-white/20 p-4 text-white shadow-xl">
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#D69A78] font-semibold">
                  Community Focused
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#B9DAD4]">
                  Serving individuals, youth, and families across Glenwood &amp;
                  Dierks, AR.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
