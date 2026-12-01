import { useEffect, useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  ExternalLink,
  Info,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

interface ContactSectionProps {
  prefilledTopic?: string;
}

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  preferredMethod: 'Phone' | 'Email';
  inquiry: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  inquiry?: string;
}

export function ContactSection({ prefilledTopic }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    phone: '',
    preferredMethod: 'Phone',
    inquiry: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefilledTopic) {
      setForm((prev) => ({
        ...prev,
        inquiry: `I would like to request information or schedule an appointment regarding ${prefilledTopic}.`,
      }));
      setSubmitted(false);
    }
  }, [prefilledTopic]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10) {
      next.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!form.inquiry.trim() || form.inquiry.trim().length < 8) {
      next.inquiry = 'Please share a brief general inquiry.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#F4EFE7] py-20 sm:py-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl space-y-4 mb-12 sm:mb-16"
        >
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#D69A78]" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#246B70]">
              Contact &amp; Locations
            </span>
          </div>
          <h2
            id="contact-heading"
            className="text-3xl sm:text-4xl lg:text-[2.7rem] font-semibold text-[#142D3B]"
          >
            Connect With{' '}
            <span className="font-editorial italic font-medium text-[#246B70] text-[1.08em]">
              Impact Counseling Clinic
            </span>
          </h2>
          <p className="text-base sm:text-lg text-[#25343A]/85 leading-relaxed">
            Reach out by phone, email, or use the general inquiry form below to
            start the conversation.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Contact Details & Locations */}
          <div className="lg:col-span-5 space-y-5">
            {/* Direct Phone & Email */}
            <div className="rounded-3xl bg-white/90 backdrop-blur-md p-6 sm:p-7 border border-[#25343A]/10 shadow-sm space-y-5">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-2xl bg-[#142D3B] text-[#D69A78] shrink-0">
                  <Phone className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#246B70]">
                    Phone
                  </p>
                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="mt-1 inline-block text-lg font-semibold text-[#142D3B] hover:text-[#246B70] hover:underline"
                  >
                    {CLINIC_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="border-t border-[#F4EFE7] pt-5 flex items-start gap-4">
                <div className="p-3 rounded-2xl bg-[#246B70] text-white shrink-0">
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#246B70]">
                    Email
                  </p>
                  <a
                    href={CLINIC_INFO.emailHref}
                    className="mt-1 inline-block text-sm sm:text-base font-semibold text-[#142D3B] hover:text-[#246B70] hover:underline break-words"
                  >
                    {CLINIC_INFO.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Main Office */}
            <div className="rounded-3xl bg-white/90 backdrop-blur-md p-6 sm:p-7 border border-[#25343A]/10 shadow-sm space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#246B70]">
                  <MapPin className="w-3.5 h-3.5 text-[#D69A78]" aria-hidden="true" />
                  <span>Main Office</span>
                </span>
                <span className="rounded-full bg-[#B9DAD4]/45 px-3 py-0.5 text-[11px] font-semibold text-[#142D3B]">
                  Glenwood, AR
                </span>
              </div>
              <p className="text-base font-semibold text-[#142D3B]">
                {CLINIC_INFO.mainOffice.street}
                <br />
                {CLINIC_INFO.mainOffice.cityStateZip}
              </p>
              <a
                href={CLINIC_INFO.mainOffice.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#246B70] hover:text-[#142D3B] hover:underline pt-1"
              >
                <span>Get Directions on Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Secondary Office */}
            <div className="rounded-3xl bg-white/90 backdrop-blur-md p-6 sm:p-7 border border-[#25343A]/10 shadow-sm space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#246B70]">
                  <MapPin className="w-3.5 h-3.5 text-[#D69A78]" aria-hidden="true" />
                  <span>Secondary Office</span>
                </span>
                <span className="rounded-full bg-[#D69A78]/25 px-3 py-0.5 text-[11px] font-semibold text-[#142D3B]">
                  By Appointment Only
                </span>
              </div>
              <p className="text-base font-semibold text-[#142D3B]">
                {CLINIC_INFO.secondaryOffice.street}
                <br />
                {CLINIC_INFO.secondaryOffice.cityStateZip}
              </p>
              <p className="text-xs text-[#25343A]/75">
                Visits at our Dierks location are scheduled by appointment only.
              </p>
              <a
                href={CLINIC_INFO.secondaryOffice.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#246B70] hover:text-[#142D3B] hover:underline pt-1"
              >
                <span>Get Directions on Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-[2rem] bg-white p-6 sm:p-9 border border-[#25343A]/10 shadow-[0_20px_50px_-20px_rgba(20,45,59,0.16)]">
              <h3 className="text-2xl font-semibold text-[#142D3B]">
                Request an Appointment or General Inquiry
              </h3>
              <p className="mt-2 text-sm text-[#25343A]/80">
                Please share your contact details and how we can assist you.
              </p>

              {/* Non-PHI Privacy Notice */}
              <div className="mt-4 rounded-2xl bg-[#F4EFE7] border border-[#25343A]/10 p-3.5 flex items-start gap-2.5 text-xs text-[#25343A]/85">
                <Info
                  className="w-4 h-4 text-[#246B70] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>
                  For your privacy, please do not include diagnoses, detailed
                  mental-health histories, medication details, or other
                  sensitive health information in this form.
                </span>
              </div>

              {submitted ? (
                <div
                  role="status"
                  className="mt-6 rounded-2xl bg-[#B9DAD4]/25 border border-[#246B70]/30 p-6 space-y-4"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-[#246B70] shrink-0 mt-0.5" />
                    <div className="space-y-2">
                      <h4 className="text-lg font-semibold text-[#142D3B]">
                        Prototype Form Validated
                      </h4>
                      <p className="text-sm text-[#25343A]/85 leading-relaxed">
                        Thank you,{' '}
                        <span className="font-semibold text-[#142D3B]">
                          {form.fullName}
                        </span>
                        . Please note that this redesign prototype form
                        validates inputs locally and{' '}
                        <strong className="font-semibold text-[#142D3B]">
                          does not submit to Impact Counseling Clinic&apos;s
                          production system
                        </strong>
                        .
                      </p>
                      <p className="text-sm text-[#25343A]/85">
                        To contact the clinic directly, please call{' '}
                        <a
                          href={CLINIC_INFO.phoneHref}
                          className="font-semibold text-[#246B70] underline"
                        >
                          {CLINIC_INFO.phoneDisplay}
                        </a>{' '}
                        or email{' '}
                        <a
                          href={CLINIC_INFO.emailHref}
                          className="font-semibold text-[#246B70] underline"
                        >
                          {CLINIC_INFO.email}
                        </a>
                        .
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({
                        fullName: '',
                        email: '',
                        phone: '',
                        preferredMethod: 'Phone',
                        inquiry: '',
                      });
                    }}
                    className="inline-flex items-center rounded-full border border-[#142D3B] px-4 py-2 text-xs font-semibold text-[#142D3B] hover:bg-white transition-colors cursor-pointer"
                  >
                    Reset Form
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="mt-6 space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-sm font-medium text-[#142D3B] mb-1.5"
                      >
                        Full Name <span className="text-[#246B70]">*</span>
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        required
                        value={form.fullName}
                        onChange={(e) =>
                          setForm({ ...form, fullName: e.target.value })
                        }
                        placeholder="Jane Doe"
                        className="w-full rounded-xl border border-[#25343A]/15 bg-[#F4EFE7]/60 px-4 py-3 text-sm text-[#142D3B] placeholder:text-[#25343A]/45 focus:border-[#246B70] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#246B70]/15 transition-all duration-200"
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-xs text-red-700">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-[#142D3B] mb-1.5"
                      >
                        Email Address <span className="text-[#246B70]">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-[#25343A]/15 bg-[#F4EFE7]/60 px-4 py-3 text-sm text-[#142D3B] placeholder:text-[#25343A]/45 focus:border-[#246B70] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#246B70]/15 transition-all duration-200"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-red-700">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-medium text-[#142D3B] mb-1.5"
                      >
                        Phone Number <span className="text-[#246B70]">*</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) =>
                          setForm({ ...form, phone: e.target.value })
                        }
                        placeholder="(870) 555-0199"
                        className="w-full rounded-xl border border-[#25343A]/15 bg-[#F4EFE7]/60 px-4 py-3 text-sm text-[#142D3B] placeholder:text-[#25343A]/45 focus:border-[#246B70] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#246B70]/15 transition-all duration-200"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-red-700">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <span className="block text-sm font-medium text-[#142D3B] mb-1.5">
                        Preferred Contact Method
                      </span>
                      <div className="grid grid-cols-2 gap-2.5">
                        {(['Phone', 'Email'] as const).map((method) => (
                          <button
                            key={method}
                            type="button"
                            onClick={() =>
                              setForm({ ...form, preferredMethod: method })
                            }
                            className={`rounded-xl border px-4 py-3 text-sm font-semibold transition-all duration-200 cursor-pointer ${
                              form.preferredMethod === method
                                ? 'border-[#142D3B] bg-[#142D3B] text-white shadow-sm'
                                : 'border-[#25343A]/15 bg-[#F4EFE7]/60 text-[#25343A] hover:bg-[#B9DAD4]/25'
                            }`}
                          >
                            {method}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry"
                      className="block text-sm font-medium text-[#142D3B] mb-1.5"
                    >
                      General Inquiry <span className="text-[#246B70]">*</span>
                    </label>
                    <textarea
                      id="inquiry"
                      name="inquiry"
                      rows={4}
                      required
                      value={form.inquiry}
                      onChange={(e) =>
                        setForm({ ...form, inquiry: e.target.value })
                      }
                      placeholder="How can our team assist you? (e.g., scheduling questions, location preference, or general service inquiry)"
                      className="w-full rounded-xl border border-[#25343A]/15 bg-[#F4EFE7]/60 px-4 py-3 text-sm text-[#142D3B] placeholder:text-[#25343A]/45 focus:border-[#246B70] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#246B70]/15 transition-all duration-200"
                    />
                    {errors.inquiry && (
                      <p className="mt-1.5 text-xs text-red-700">
                        {errors.inquiry}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#142D3B] px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-md hover:bg-[#246B70] transition-colors cursor-pointer w-full sm:w-auto"
                  >
                    <Send className="w-4 h-4 text-[#D69A78]" />
                    <span>Send General Inquiry</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
