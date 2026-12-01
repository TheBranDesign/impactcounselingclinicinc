import { ArrowRight } from 'lucide-react';

interface AppointmentCtaSectionProps {
  onBookClick: () => void;
}

export function AppointmentCtaSection({
  onBookClick,
}: AppointmentCtaSectionProps) {
  return (
    <section
      aria-labelledby="cta-heading"
      className="bg-[#EBF2EE] py-18 sm:py-22 border-b border-[#D7E3DC]"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <span className="inline-block text-xs font-semibold uppercase tracking-[0.16em] text-[#4A6D62]">
          Begin Your Care Journey
        </span>
        <h2
          id="cta-heading"
          className="text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold text-[#1F2928] leading-tight"
        >
          Taking the First Step Can Make a Difference.
        </h2>
        <p className="text-base sm:text-lg text-[#4A5755] max-w-2xl mx-auto leading-relaxed">
          Reach out to our team. We&apos;re here to help you explore the next
          step in your care journey.
        </p>
        <div className="pt-2">
          <button
            type="button"
            onClick={onBookClick}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1D3B3A] px-8 py-4 text-base font-semibold text-white shadow-md hover:bg-[#152C2B] hover:shadow-lg transition-all duration-200 cursor-pointer"
          >
            <span>Request an Appointment</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
