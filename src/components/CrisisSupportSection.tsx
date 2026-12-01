import { motion } from 'framer-motion';
import { AlertTriangle, ExternalLink, PhoneCall } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

export function CrisisSupportSection() {
  const assetBase = import.meta.env.BASE_URL;

  return (
    <section
      id="crisis-support"
      aria-labelledby="crisis-heading"
      className="bg-[#142D3B] text-white py-16 sm:py-22"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="rounded-[2rem] bg-white/8 backdrop-blur-xl border border-white/15 p-7 sm:p-10 lg:p-12 shadow-2xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-8 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#D69A78]/20 border border-[#D69A78]/40 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#D69A78]">
                <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Crisis Support &amp; Immediate Resources</span>
              </div>

              <h2
                id="crisis-heading"
                className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-white leading-tight"
              >
                Here to Help &mdash;{' '}
                <span className="font-editorial italic font-medium text-[#B9DAD4] text-[1.06em]">
                  You Don&apos;t Have to Face This Alone
                </span>
              </h2>

              <p className="text-sm sm:text-base text-[#B9DAD4] leading-relaxed">
                If you or someone you know is struggling with thoughts of
                suicide or experiencing an emotional crisis, free and
                confidential 24/7 support is available through the Suicide &amp;
                Crisis Lifeline.
              </p>

              {/* Emergency Disclaimer */}
              <div className="rounded-2xl bg-[#142D3B]/80 border border-[#D69A78]/35 p-4 text-xs sm:text-sm text-white/95 leading-relaxed">
                <strong className="font-semibold text-[#D69A78]">
                  Important Notice:
                </strong>{' '}
                This website is not an emergency response service and is not
                monitored 24/7. If you or someone else is in immediate danger or
                experiencing a life-threatening emergency, please call{' '}
                <a
                  href="tel:911"
                  className="underline font-semibold text-white hover:text-[#D69A78]"
                >
                  911
                </a>{' '}
                or go to the nearest emergency room right away.
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="tel:988"
                  className="inline-flex items-center gap-2 rounded-full bg-[#D69A78] px-6 py-3 text-sm font-semibold text-[#142D3B] hover:bg-[#c88865] transition-colors shadow-md"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Call or Text 988</span>
                </a>

                <a
                  href={CLINIC_INFO.crisisResources.lifelineUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/5 px-5 py-3 text-sm font-medium text-white hover:bg-white/15 transition-colors"
                >
                  <span>988 Lifeline Website</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <a
                  href={CLINIC_INFO.crisisResources.arkansasCrisisUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/5 px-5 py-3 text-sm font-medium text-white hover:bg-white/15 transition-colors"
                >
                  <span>Arkansas Crisis Center</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-4 flex justify-center lg:justify-end">
              <div className="rounded-3xl bg-white p-6 shadow-xl max-w-[220px] w-full flex flex-col items-center text-center">
                <img
                  src={`${assetBase}images/lifeline-988.webp`}
                  alt="988 Suicide & Crisis Lifeline"
                  loading="lazy"
                  className="w-32 h-32 object-contain"
                />
                <p className="mt-2 text-xs font-semibold text-[#25343A]">
                  Free, confidential 24/7 support
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
