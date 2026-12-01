import { AlertTriangle, ExternalLink, PhoneCall } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

export function CrisisSupportSection() {
  const assetBase = import.meta.env.BASE_URL;

  return (
    <section
      id="crisis-support"
      aria-labelledby="crisis-heading"
      className="bg-[#1D3B3A] text-[#FAF7F2] py-16 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#152C2B] border border-white/15 p-7 sm:p-10 lg:p-12 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-8 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#CFE2D9]">
                <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Crisis Support &amp; Immediate Resources</span>
              </div>

              <h2
                id="crisis-heading"
                className="text-2xl sm:text-3xl font-semibold text-white"
              >
                Here to Help — You Don&apos;t Have to Face This Alone
              </h2>

              <p className="text-sm sm:text-base text-[#DCE8E2] leading-relaxed">
                If you or someone you know is struggling with thoughts of
                suicide or experiencing an emotional crisis, free and
                confidential 24/7 support is available through the Suicide &amp;
                Crisis Lifeline.
              </p>

              {/* Important Emergency Disclaimer */}
              <div className="rounded-2xl bg-white/8 border border-white/15 p-4 text-xs sm:text-sm text-[#FAF7F2] leading-relaxed">
                <strong className="font-semibold text-white">
                  Important Notice:
                </strong>{' '}
                This website is not an emergency response service and is not
                monitored 24/7. If you or someone else is in immediate danger or
                experiencing a life-threatening emergency, please call{' '}
                <a
                  href="tel:911"
                  className="underline font-semibold text-white hover:text-[#CFE2D9]"
                >
                  911
                </a>{' '}
                or go to the nearest emergency room right away.
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="tel:988"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#152C2B] hover:bg-[#EBF2EE] transition-colors"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Call or Text 988</span>
                </a>

                <a
                  href={CLINIC_INFO.crisisResources.lifelineUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/30 px-5 py-3 text-sm font-medium text-white hover:bg-white/10 transition-colors"
                >
                  <span>988 Lifeline Website</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <a
                  href={CLINIC_INFO.crisisResources.arkansasCrisisUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/30 px-5 py-3 text-sm font-medium text-white hover:bg-white/10 transition-colors"
                >
                  <span>Arkansas Crisis Center</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-4 flex justify-center lg:justify-end">
              <div className="rounded-3xl bg-white p-6 shadow-md max-w-[220px] w-full flex flex-col items-center text-center">
                <img
                  src={`${assetBase}images/lifeline-988.webp`}
                  alt="988 Suicide & Crisis Lifeline"
                  loading="lazy"
                  className="w-32 h-32 object-contain"
                />
                <p className="mt-2 text-xs font-medium text-[#4A5755]">
                  Free, confidential 24/7 support
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
