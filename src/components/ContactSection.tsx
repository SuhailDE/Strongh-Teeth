import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Navigation,
  Phone,
  Send,
} from 'lucide-react';
import { motion } from 'motion/react';
import { submitToGoogleSheets } from '../config/googleSheets';

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [mapActive, setMapActive] = useState(false);

  const validate = () => {
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = 'Please enter your name.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = 'Please enter a valid email.';
    }
    if (!phone.trim() || phone.replace(/\D/g, '').length < 7) {
      next.phone = 'Please enter a valid phone number.';
    }
    if (!message.trim() || message.trim().length < 5) {
      next.message = 'Please enter a short message.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setSubmitted(false);

    if (!validate()) return;

    setIsSubmitting(true);
    try {
      await submitToGoogleSheets({
        formType: 'Contact',
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        message: message.trim(),
        submittedAt: new Date().toISOString(),
      });
      setSubmitted(true);
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
      setErrors({});
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? `Could not send message (${err.message}).`
          : 'Could not send message right now.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-wide text-[#1595E5]">
            Visit Our Studio
          </p>
          <h2
            className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#10243B] sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Get in Touch With ToothMate
          </h2>
          <p className="mt-3.5 text-base leading-relaxed text-[#60758C] sm:text-lg">
            Have questions about treatments, insurance, or directions? Send us
            a message or stop by our clinic.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Info Cards + Interactive Map Placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-6 lg:col-span-5"
          >
            <div className="glass-surface rounded-[28px] p-6 sm:p-7 space-y-5">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1595E5]/12 text-[#1595E5]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display text-sm font-bold text-[#10243B]">
                    Clinic Address
                  </p>
                  <p className="mt-0.5 text-sm text-[#60758C]">
                    420 Pacific Wellness Plaza, Suite 310, San Francisco, CA
                    94108
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1595E5]/12 text-[#1595E5]">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display text-sm font-bold text-[#10243B]">
                    Phone
                  </p>
                  <p className="mt-0.5 text-sm text-[#60758C] tabular-nums">
                    +1 (415) 555-0148 · Emergency: (800) 555-0199
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1595E5]/12 text-[#1595E5]">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display text-sm font-bold text-[#10243B]">
                    Email
                  </p>
                  <p className="mt-0.5 text-sm text-[#60758C]">
                    care@toothmateclinic.com
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1595E5]/12 text-[#1595E5]">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display text-sm font-bold text-[#10243B]">
                    Opening Hours
                  </p>
                  <p className="mt-0.5 text-sm text-[#60758C]">
                    Mon – Fri: 8:30 AM – 7:00 PM · Sat: 9:00 AM – 4:00 PM
                  </p>
                </div>
              </div>
            </div>

            {/* Interactive Map Placeholder */}
            <div className="glass-surface relative flex-1 min-h-[220px] overflow-hidden rounded-[28px] p-3">
              <div className="relative flex h-full min-h-[196px] w-full flex-col justify-between overflow-hidden rounded-[20px] bg-gradient-to-br from-[#DDF1FF] via-[#EAF6FF] to-[#CBE8FC] p-5">
                {/* Architectural Vector Street Grid */}
                <svg
                  viewBox="0 0 400 220"
                  className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
                  aria-hidden="true"
                >
                  <path
                    d="M0 55H400M0 120H400M0 175H400M75 0V220M185 0V220M300 0V220"
                    stroke="#FFFFFF"
                    strokeWidth="6"
                  />
                  <path
                    d="M120 0L240 220"
                    stroke="#55B9F2"
                    strokeOpacity="0.3"
                    strokeWidth="10"
                  />
                  <rect
                    x="198"
                    y="66"
                    width="88"
                    height="42"
                    rx="8"
                    fill="#1595E5"
                    fillOpacity="0.1"
                  />
                </svg>

                <div className="relative z-10 flex items-center justify-between">
                  <span className="rounded-xl bg-white/85 px-3 py-1.5 text-xs font-semibold text-[#10243B] shadow-sm backdrop-blur-md">
                    Union Square · San Francisco
                  </span>

                  <button
                    type="button"
                    onClick={() => setMapActive((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#1595E5] px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#107CC2] cursor-pointer"
                  >
                    <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{mapActive ? 'Hide Details' : 'Directions'}</span>
                  </button>
                </div>

                {/* Centered Clinic Pin */}
                <div className="relative z-10 my-auto flex flex-col items-center">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-white bg-[#1595E5] text-white shadow-[0_10px_24px_rgba(21,149,229,0.45)]">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="mt-2 rounded-xl bg-white/90 px-3 py-1 text-xs font-bold text-[#10243B] shadow-sm backdrop-blur-md">
                    ToothMate Dental Studio
                  </div>
                  {mapActive && (
                    <div className="mt-2 rounded-xl bg-[#10243B]/90 px-3.5 py-2 text-center text-[11px] text-white shadow-lg">
                      2 min walk from Powell BART · Valet parking at Suite 310
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="glass-surface-strong rounded-[30px] p-6 sm:p-9 lg:col-span-7"
          >
            <h3 className="font-display text-2xl font-bold text-[#10243B]">
              Send Us a Message
            </h3>
            <p className="mt-1.5 text-sm text-[#60758C]">
              Our patient care desk replies within 2 business hours.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              {submitError && (
                <div
                  role="alert"
                  className="flex items-center gap-2.5 rounded-2xl border border-rose-200 bg-rose-50 p-3.5 text-sm text-rose-800"
                >
                  <AlertCircle className="h-4 w-4 shrink-0 text-rose-600" />
                  <span>{submitError}</span>
                </div>
              )}

              {submitted && (
                <div
                  role="status"
                  className="flex items-center gap-2.5 rounded-2xl border border-emerald-200 bg-emerald-50/90 p-3.5 text-sm text-emerald-900"
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                  <span>
                    Message received! Our dental care team will follow up
                    shortly.
                  </span>
                </div>
              )}

              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-xs font-semibold text-[#10243B]"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="glass-input w-full rounded-2xl px-4 py-3 text-sm text-[#10243B] placeholder:text-[#60758C]/65"
                />
                {errors.name && (
                  <p className="mt-1 text-xs font-medium text-rose-600">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-semibold text-[#10243B]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="glass-input w-full rounded-2xl px-4 py-3 text-sm text-[#10243B] placeholder:text-[#60758C]/65"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs font-medium text-rose-600">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="mb-1.5 block text-xs font-semibold text-[#10243B]"
                  >
                    Phone
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 (555) 012-3456"
                    className="glass-input w-full rounded-2xl px-4 py-3 text-sm text-[#10243B] placeholder:text-[#60758C]/65"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs font-medium text-rose-600">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-semibold text-[#10243B]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us how our dental specialists can help..."
                  className="glass-input w-full rounded-2xl px-4 py-3 text-sm text-[#10243B] placeholder:text-[#60758C]/65"
                />
                {errors.message && (
                  <p className="mt-1 text-xs font-medium text-rose-600">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-toothmate inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[18px] px-6 py-3.5 text-sm font-semibold text-white cursor-pointer disabled:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1595E5] focus-visible:ring-offset-2"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
