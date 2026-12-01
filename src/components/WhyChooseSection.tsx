import { Check } from 'lucide-react';
import { WHY_CHOOSE_ITEMS } from '../data/clinicData';

export function WhyChooseSection() {
  const assetBase = import.meta.env.BASE_URL;

  return (
    <section
      aria-labelledby="why-choose-heading"
      className="bg-[#F3EDE2] py-20 sm:py-26 border-y border-[#E5DDD0]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Layered Imagery */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="overflow-hidden rounded-[2rem] shadow-lg border-4 border-white aspect-[4/4.5] bg-[#FAF7F2]">
                <img
                  src={`${assetBase}images/therapy-47.jpg`}
                  alt="Clinician speaking attentively during a counseling consultation"
                  loading="lazy"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="hidden sm:block absolute -bottom-6 -right-6 w-44 overflow-hidden rounded-2xl shadow-xl border-4 border-white aspect-[3/4] bg-[#FAF7F2]">
                <img
                  src={`${assetBase}images/therapy-42.jpg`}
                  alt="Therapist taking careful notes during a personalized session"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Pillars Content */}
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-8">
            <div className="space-y-4">
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.16em] text-[#4A6D62]">
                Why Choose Impact Counseling Clinic
              </span>
              <h2
                id="why-choose-heading"
                className="text-3xl sm:text-4xl font-semibold text-[#1F2928] leading-tight"
              >
                A Supportive Space Built Around Your Well-Being
              </h2>
              <p className="text-base sm:text-lg text-[#4A5755] leading-relaxed">
                Choosing a counseling provider is a deeply personal decision.
                Our team focuses on creating a safe, welcoming environment where
                individuals and families feel supported at every step.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {WHY_CHOOSE_ITEMS.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl bg-[#FAF7F2] p-5 border border-[#E5DDD0]"
                >
                  <div className="flex items-center gap-2.5 mb-2">
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#1D3B3A] text-white shrink-0">
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <h3 className="text-base font-semibold text-[#1F2928]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm text-[#4A5755] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
