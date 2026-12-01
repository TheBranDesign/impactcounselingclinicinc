import { Quote } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

export function TrustIntroSection() {
  return (
    <section
      aria-labelledby="trust-heading"
      className="bg-[#F3EDE2] py-16 sm:py-22 border-y border-[#E5DDD0]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.16em] text-[#4A6D62]">
              Welcome to Impact Counseling Clinic
            </span>
            <h2
              id="trust-heading"
              className="text-3xl sm:text-4xl font-semibold text-[#1F2928] leading-tight"
            >
              Care That Meets You Where You Are.
            </h2>
            <p className="text-base sm:text-lg text-[#4A5755] leading-relaxed">
              At Impact Counseling Clinic in Glenwood and Dierks, Arkansas, our
              team is dedicated to guiding individuals, children, and families
              through meaningful personal growth and emotional well-being. With
              specialized offerings—including Intensive In-Home Services,
              Individual Therapy, Marriage &amp; Family Therapy, Child &amp;
              Youth Services, Behavioral Services, Group Therapy, Medication
              Management, and Crisis Services—we tailor our approach to your
              unique needs.
            </p>
          </div>

          <div className="lg:col-span-5">
            <blockquote className="relative rounded-3xl bg-[#FAF7F2] p-7 sm:p-9 border border-[#E5DDD0] shadow-sm">
              <Quote
                className="w-8 h-8 text-[#5E8276]/40 mb-3"
                aria-hidden="true"
              />
              <p
                style={{ fontFamily: 'var(--font-serif)' }}
                className="text-xl sm:text-2xl italic text-[#1F2928] leading-relaxed"
              >
                &ldquo;{CLINIC_INFO.quote.text}&rdquo;
              </p>
              <footer className="mt-4 text-sm font-semibold text-[#4A6D62]">
                &mdash; {CLINIC_INFO.quote.author}
              </footer>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
