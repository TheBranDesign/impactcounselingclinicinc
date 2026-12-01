import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface AppointmentCtaSectionProps {
  onBookClick: () => void;
}

export function AppointmentCtaSection({
  onBookClick,
}: AppointmentCtaSectionProps) {
  const assetBase = import.meta.env.BASE_URL;

  return (
    <section
      aria-labelledby="cta-heading"
      className="relative overflow-hidden bg-[#246B70] py-20 sm:py-28"
    >
      {/* Full-Width Atmospheric Photography Backdrop */}
      <img
        src={`${assetBase}images/therapy-47.jpg`}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover object-top opacity-30"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-br from-[#142D3B]/92 via-[#246B70]/85 to-[#142D3B]/92"
      />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-[2.25rem] bg-white/10 backdrop-blur-2xl border border-white/20 p-8 sm:p-12 lg:p-14 text-center shadow-2xl space-y-6"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#D69A78]">
            Begin Your Care Journey
          </span>

          <h2
            id="cta-heading"
            className="text-3xl sm:text-4xl lg:text-[2.9rem] font-semibold text-white leading-[1.12]"
          >
            Your Next Chapter Can Start With{' '}
            <span className="font-editorial italic font-medium text-[#B9DAD4] text-[1.08em]">
              One Conversation.
            </span>
          </h2>

          <p className="text-base sm:text-lg text-[#B9DAD4] max-w-2xl mx-auto leading-relaxed">
            Reach out to our team. We&apos;re here to help you explore the next
            step in your care journey.
          </p>

          <div className="pt-2">
            <button
              type="button"
              onClick={onBookClick}
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#D69A78] px-8 py-4 text-base font-semibold text-[#142D3B] shadow-lg hover:bg-[#c88865] hover:shadow-xl transition-all duration-200 cursor-pointer"
            >
              <span>Let&apos;s Connect</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
