import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { WHY_CHOOSE_ITEMS } from '../data/clinicData';

export function WhyChooseSection() {
  const assetBase = import.meta.env.BASE_URL;

  return (
    <section
      aria-labelledby="why-choose-heading"
      className="bg-[#F4EFE7] py-20 sm:py-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Layered Asymmetric Photo Composition */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 order-2 lg:order-1"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -top-5 -left-5 w-32 h-32 rounded-3xl bg-[#B9DAD4]/55 -z-0"
              />
              <div className="relative z-10 overflow-hidden rounded-[2.25rem] shadow-xl border-4 border-white aspect-[4/4.5] bg-white">
                <img
                  src={`${assetBase}images/therapy-47.jpg`}
                  alt="Clinician speaking attentively during a counseling consultation"
                  loading="lazy"
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="hidden sm:block z-20 absolute -bottom-7 -right-6 w-44 overflow-hidden rounded-2xl shadow-2xl border-4 border-white aspect-[3/4] bg-white">
                <img
                  src={`${assetBase}images/therapy-42.jpg`}
                  alt="Therapist taking careful notes during a personalized session"
                  loading="lazy"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
          </motion.div>

          {/* Editorial Pillars */}
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-8">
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
                  Why Choose Impact Counseling Clinic
                </span>
              </div>
              <h2
                id="why-choose-heading"
                className="text-3xl sm:text-4xl lg:text-[2.7rem] font-semibold text-[#142D3B] leading-tight"
              >
                A Supportive Space Built Around{' '}
                <span className="font-editorial italic font-medium text-[#246B70] text-[1.08em]">
                  Your Well-Being.
                </span>
              </h2>
              <p className="text-base sm:text-lg text-[#25343A]/85 leading-relaxed">
                Choosing a counseling provider is a deeply personal decision.
                Our team focuses on creating a safe, welcoming environment where
                individuals and families feel supported at every step.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {WHY_CHOOSE_ITEMS.map((item, idx) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: 0.05 * idx }}
                  className="rounded-2xl bg-white/85 backdrop-blur-sm p-5 border border-[#25343A]/10 shadow-xs hover:shadow-md hover:border-[#246B70]/30 transition-all duration-200"
                >
                  <div className="flex items-center gap-2.5 mb-2">
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#246B70] text-white shrink-0">
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <h3 className="text-base font-semibold text-[#142D3B]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm text-[#25343A]/80 leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
