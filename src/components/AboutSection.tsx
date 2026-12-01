import { Compass, Eye, Phone } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

export function AboutSection() {
  const assetBase = import.meta.env.BASE_URL;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-[#FAF7F2] py-20 sm:py-26"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Editorial Text */}
          <div className="lg:col-span-7 space-y-7">
            <div className="space-y-4">
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.16em] text-[#4A6D62]">
                About the Clinic
              </span>
              <h2
                id="about-heading"
                className="text-3xl sm:text-4xl font-semibold text-[#1F2928] leading-tight"
              >
                Where Compassion Meets Dedicated Care in Arkansas
              </h2>
              <p className="text-base sm:text-lg text-[#4A5755] leading-relaxed">
                At Impact Counseling Clinic in Glenwood, AR, we are dedicated to
                providing compassionate, comprehensive mental health services to
                individuals, families, and children in our community. Our
                therapists tailor our approach to your unique needs in a warm,
                welcoming environment.
              </p>
            </div>

            {/* Mission & Vision Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="rounded-3xl bg-white p-6 border border-[#E5DDD0] shadow-xs space-y-3">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-2xl bg-[#EBF2EE] text-[#1D3B3A]">
                  <Compass className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-[#1F2928]">
                  Our Mission
                </h3>
                <p className="text-sm text-[#4A5755] leading-relaxed">
                  {CLINIC_INFO.mission}
                </p>
              </div>

              <div className="rounded-3xl bg-white p-6 border border-[#E5DDD0] shadow-xs space-y-3">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-2xl bg-[#EBF2EE] text-[#1D3B3A]">
                  <Eye className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-[#1F2928]">
                  Our Vision
                </h3>
                <p className="text-sm text-[#4A5755] leading-relaxed">
                  {CLINIC_INFO.vision}
                </p>
              </div>
            </div>

            <div className="pt-1">
              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#1D3B3A] hover:underline"
              >
                <Phone className="w-4 h-4 text-[#4A6D62]" />
                <span>
                  Questions about our clinic? Call us at{' '}
                  {CLINIC_INFO.phoneDisplay}
                </span>
              </a>
            </div>
          </div>

          {/* Editorial Photo */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[2rem] shadow-lg border-4 border-white aspect-[4/5] bg-[#F3EDE2]">
              <img
                src={`${assetBase}images/therapy-41.jpg`}
                alt="Counselor gesturing warmly during a supportive therapy conversation"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
