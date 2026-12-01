import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

export function TrustIntroSection() {
  return (
    <section
      aria-labelledby="trust-heading"
      className="bg-[#F4EFE7] py-16 sm:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-5"
          >
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#D69A78]" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#246B70]">
                Impact Counseling Clinic
              </span>
            </div>

            <h2
              id="trust-heading"
              className="text-3xl sm:text-4xl lg:text-[2.8rem] font-semibold text-[#142D3B] leading-[1.12]"
            >
              Care That Meets You{' '}
              <span className="font-editorial italic font-medium text-[#246B70] text-[1.08em]">
                Where You Are.
              </span>
            </h2>

            <p className="text-base sm:text-lg text-[#25343A]/85 leading-relaxed">
              At Impact Counseling Clinic in Glenwood and Dierks, Arkansas, our
              team is dedicated to guiding individuals, children, and families
              through meaningful personal growth and emotional well-being. With
              specialized offerings—including Intensive In-Home Services,
              Individual Therapy, Marriage &amp; Family Therapy, Child &amp;
              Youth Services, Behavioral Services, Group Therapy, Medication
              Management, and Crisis Services—we tailor our approach to your
              unique needs.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.65,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-5"
          >
            <blockquote className="relative rounded-[2rem] bg-white/80 backdrop-blur-md p-7 sm:p-9 border border-[#25343A]/10 shadow-[0_16px_44px_-16px_rgba(20,45,59,0.14)]">
              <div className="flex items-center justify-between mb-4">
                <Quote
                  className="w-8 h-8 text-[#D69A78]"
                  aria-hidden="true"
                />
                <span className="h-1.5 w-12 rounded-full bg-[#B9DAD4]" />
              </div>
              <p className="font-editorial text-2xl sm:text-[1.7rem] italic text-[#142D3B] leading-snug">
                &ldquo;{CLINIC_INFO.quote.text}&rdquo;
              </p>
              <footer className="mt-5 pt-4 border-t border-[#F4EFE7] text-xs uppercase tracking-[0.14em] font-semibold text-[#246B70]">
                &mdash; {CLINIC_INFO.quote.author}
              </footer>
            </blockquote>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
