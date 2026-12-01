import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, MapPin, Phone, Sparkles } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

interface HeroSectionProps {
  onBookClick: () => void;
  onExploreServices: () => void;
}

export function HeroSection({
  onBookClick,
  onExploreServices,
}: HeroSectionProps) {
  const assetBase = import.meta.env.BASE_URL;
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const imageParallax = useTransform(scrollYProgress, [0, 1], [0, 36]);
  const cardParallax = useTransform(scrollYProgress, [0, 1], [0, -24]);

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative overflow-hidden bg-[#142D3B] text-white pt-32 pb-24 sm:pt-36 sm:pb-28 lg:pt-40 lg:pb-36"
    >
      {/* Subtle Animated Gradient & Organic Shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-24 w-[520px] h-[520px] rounded-full bg-[#246B70]/45 blur-[110px] animate-float-slow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 -left-24 w-[420px] h-[420px] rounded-full bg-[#D69A78]/20 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-28 right-1/3 w-72 h-72 rounded-full border border-[#B9DAD4]/10"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 space-y-6 sm:space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-white/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#B9DAD4]"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#D69A78]" />
              <span>Glenwood &amp; Dierks, Arkansas</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.65,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold leading-[1.06] text-white"
            >
              Every Journey Deserves{' '}
              <span className="font-editorial italic font-medium text-[#B9DAD4] text-[1.08em]">
                a Place to Begin.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.65,
                delay: 0.16,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-base sm:text-lg text-[#B9DAD4]/90 leading-relaxed max-w-xl"
            >
              Compassionate care, meaningful connections, and support for
              individuals and families as they navigate life&apos;s challenges.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.65,
                delay: 0.24,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1"
            >
              <button
                type="button"
                onClick={onExploreServices}
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#D69A78] px-7 py-3.5 text-sm sm:text-base font-semibold text-[#142D3B] shadow-lg hover:bg-[#c88865] transition-all duration-200 cursor-pointer"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-white/25 px-7 py-3.5 text-sm sm:text-base font-semibold text-white hover:bg-white/20 transition-all duration-200 cursor-pointer"
              >
                <span>Connect With Our Team</span>
              </button>
            </motion.div>

            {/* Direct Info Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.32 }}
              className="pt-4 border-t border-white/15 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#B9DAD4]"
            >
              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex items-center gap-2 font-semibold text-white hover:text-[#D69A78] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#D69A78]" />
                <span>{CLINIC_INFO.phoneDisplay}</span>
              </a>
              <span className="text-white/25 hidden sm:inline">|</span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#D69A78]" />
                <span>408 N 1st St. Suite C, Glenwood, AR</span>
              </span>
            </motion.div>
          </div>

          {/* Right Layered Photo & Glass Composition */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Decorative Terracotta Ring */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -top-6 -right-6 w-40 h-40 rounded-full border-2 border-[#D69A78]/35 pointer-events-none"
              />

              <div className="grid grid-cols-12 gap-4 items-end">
                {/* Main Portrait Frame */}
                <motion.div
                  style={{ y: imageParallax }}
                  className="col-span-7"
                >
                  <div className="overflow-hidden rounded-[2rem] shadow-2xl border border-white/20 bg-[#246B70]/30 aspect-[3/4]">
                    <img
                      src={`${assetBase}images/therapy-43.jpg`}
                      alt="Warm, welcoming portrait representing compassionate care at Impact Counseling Clinic"
                      className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                </motion.div>

                {/* Secondary Photo + Floating Frosted-Glass Card */}
                <div className="col-span-5 space-y-4">
                  <div className="overflow-hidden rounded-[1.75rem] shadow-xl border border-white/20 bg-[#246B70]/30 aspect-square">
                    <img
                      src={`${assetBase}images/therapy-37.jpg`}
                      alt="Counselor and client speaking in a calm, supportive setting"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    />
                  </div>

                  {/* Floating Glass Information Card */}
                  <motion.div
                    style={{ y: cardParallax }}
                    className="rounded-2xl bg-white/12 backdrop-blur-xl border border-white/20 p-4 sm:p-5 shadow-xl"
                  >
                    <p className="text-[11px] uppercase tracking-[0.14em] text-[#D69A78] font-semibold">
                      Provider-Led Clinic
                    </p>
                    <p className="mt-1.5 text-xs sm:text-sm leading-snug text-white/95">
                      Guided by ethics, values, respect, and kindness for every
                      individual and family.
                    </p>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Curved Organic Bottom Transition */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 inset-x-0 overflow-hidden leading-none pointer-events-none"
      >
        <svg
          viewBox="0 0 1440 72"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-10 sm:h-14 lg:h-16"
          preserveAspectRatio="none"
        >
          <path
            d="M0 72H1440V28C1210 68 960 0 720 18C480 36 220 70 0 24V72Z"
            fill="#F4EFE7"
          />
        </svg>
      </div>
    </section>
  );
}
