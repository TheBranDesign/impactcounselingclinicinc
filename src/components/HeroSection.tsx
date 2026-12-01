import { ArrowRight, MapPin, Phone } from 'lucide-react';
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

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#FAF7F2] pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      {/* Subtle organic background shape */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-[480px] h-[480px] rounded-full bg-[#EBF2EE]/70 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 w-[380px] h-[380px] rounded-full bg-[#F3EDE2] blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 space-y-7 animate-fade-up">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#EBF2EE] border border-[#D7E3DC] px-4 py-1.5 text-xs sm:text-sm font-medium text-[#1D3B3A]">
              <MapPin className="w-3.5 h-3.5 text-[#4A6D62]" />
              <span>Glenwood &amp; Dierks, Arkansas</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold leading-[1.1] text-[#1F2928]">
              Your Journey Toward{' '}
              <span className="text-[#1D3B3A]">Healing</span> Starts Here.
            </h1>

            <p className="text-base sm:text-lg text-[#4A5755] leading-relaxed max-w-xl">
              Compassionate counseling and behavioral health services to help
              individuals and families find support, build resilience, and move
              forward.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1D3B3A] px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-md hover:bg-[#152C2B] hover:shadow-lg transition-all duration-200 cursor-pointer"
              >
                <span>Schedule an Appointment</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onExploreServices}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white border border-[#D7E3DC] px-7 py-3.5 text-sm sm:text-base font-semibold text-[#1D3B3A] hover:bg-[#EBF2EE]/60 transition-all duration-200 cursor-pointer"
              >
                <span>Explore Our Services</span>
              </button>
            </div>

            {/* Quiet direct contact strip */}
            <div className="pt-4 border-t border-[#E5DDD0] flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#4A5755]">
              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex items-center gap-2 font-medium text-[#1D3B3A] hover:underline"
              >
                <Phone className="w-4 h-4 text-[#4A6D62]" />
                <span>{CLINIC_INFO.phoneDisplay}</span>
              </a>
              <span className="text-[#D7E3DC] hidden sm:inline">|</span>
              <span>
                Main Office: 408 N 1st St. Suite C, Glenwood, AR
              </span>
            </div>
          </div>

          {/* Right Layered Photo Composition */}
          <div className="lg:col-span-6 animate-fade-up-delay-1">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              <div className="grid grid-cols-12 gap-4 items-end">
                {/* Primary portrait */}
                <div className="col-span-7">
                  <div className="overflow-hidden rounded-[2rem] shadow-lg border-4 border-white bg-[#F3EDE2] aspect-[3/4]">
                    <img
                      src={`${assetBase}images/therapy-43.jpg`}
                      alt="Warm, welcoming portrait representing compassionate care at Impact Counseling Clinic"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>

                {/* Secondary layered counseling session photo */}
                <div className="col-span-5 space-y-4">
                  <div className="overflow-hidden rounded-[1.75rem] shadow-md border-4 border-white bg-[#F3EDE2] aspect-square">
                    <img
                      src={`${assetBase}images/therapy-37.jpg`}
                      alt="Counselor and client speaking in a calm, supportive setting"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Subtle warm card */}
                  <div className="rounded-2xl bg-[#1D3B3A] text-white p-4 sm:p-5 shadow-md">
                    <p className="text-xs uppercase tracking-wider text-[#9CC0B3] font-semibold">
                      Provider-Led Care
                    </p>
                    <p className="mt-1.5 text-sm leading-snug text-[#FAF7F2]">
                      Ethics, values, respect, and kindness at the heart of
                      every session.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
