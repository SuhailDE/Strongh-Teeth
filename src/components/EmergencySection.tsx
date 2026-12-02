import React from 'react';
import { PhoneCall, ShieldAlert } from 'lucide-react';
import { motion } from 'motion/react';

interface EmergencySectionProps {
  onBookUrgent: () => void;
}

export const EmergencySection: React.FC<EmergencySectionProps> = ({
  onBookUrgent,
}) => {
  return (
    <section id="emergency" className="relative py-10 sm:py-14">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="glass-surface-strong relative overflow-hidden rounded-[30px] border-rose-200/80 p-6 sm:p-10 lg:p-12"
        >
          {/* Subtle Coral Glow Accent */}
          <div
            className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-rose-400/15 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-rose-50 px-3.5 py-1 text-xs font-semibold text-rose-700">
                <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                <span>24/7 Priority Triage · Same-Day Relief</span>
              </div>

              <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#10243B] sm:text-4xl">
                Dental Emergency?
              </h2>

              <p className="mt-2.5 text-base leading-relaxed text-[#60758C] sm:text-lg">
                Get fast professional assistance when you need it most. Reach our
                on-call dentist directly at{' '}
                <a
                  href="tel:+18005550199"
                  className="font-bold text-rose-600 underline decoration-rose-300 underline-offset-4 hover:text-rose-700 tabular-nums"
                >
                  (800) 555-0199
                </a>{' '}
                or reserve an immediate urgent slot.
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <a
                href="tel:+18005550199"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[18px] bg-rose-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_26px_rgba(225,29,72,0.28)] transition-all hover:-translate-y-0.5 hover:bg-rose-700 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
              >
                <PhoneCall className="h-4 w-4" aria-hidden="true" />
                <span>Call Emergency</span>
              </a>

              <button
                type="button"
                onClick={onBookUrgent}
                className="inline-flex min-h-[48px] items-center justify-center rounded-[18px] border border-rose-200 bg-white/85 px-6 py-3.5 text-sm font-semibold text-[#10243B] transition-all hover:-translate-y-0.5 hover:border-rose-300 hover:bg-white whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
              >
                Book Urgent Appointment
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
