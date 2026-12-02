import React from 'react';
import {
  Activity,
  ArrowUpRight,
  Baby,
  Clock,
  ShieldAlert,
  Smile,
  Sparkles,
  Stethoscope,
  Sun,
} from 'lucide-react';
import { motion } from 'motion/react';
import { TREATMENTS, type Treatment } from '../data/dentalData';
import { TreatmentIllustration3D } from './TreatmentIllustration3D';

interface TreatmentsSectionProps {
  onSelectTreatment: (treatment: Treatment) => void;
  onBookTreatment: (treatmentTitle: string) => void;
}

const TREATMENT_ICONS: Record<Treatment['visualKey'], React.ReactNode> = {
  cleaning: <Sparkles className="h-4 w-4" aria-hidden="true" />,
  whitening: <Sun className="h-4 w-4" aria-hidden="true" />,
  implants: <Stethoscope className="h-4 w-4" aria-hidden="true" />,
  braces: <Smile className="h-4 w-4" aria-hidden="true" />,
  rootCanal: <Activity className="h-4 w-4" aria-hidden="true" />,
  cosmetic: <Sparkles className="h-4 w-4" aria-hidden="true" />,
  pediatric: <Baby className="h-4 w-4" aria-hidden="true" />,
  emergency: <ShieldAlert className="h-4 w-4" aria-hidden="true" />,
};

export const TreatmentsSection: React.FC<TreatmentsSectionProps> = ({
  onSelectTreatment,
  onBookTreatment,
}) => {
  return (
    <section id="treatments" className="relative py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-wide text-[#1595E5]">
            Specialized Treatments
          </p>
          <h2
            className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#10243B] sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Complete Care For Your Smile
          </h2>
          <p className="mt-3.5 text-base leading-relaxed text-[#60758C] sm:text-lg">
            Everything you need for a healthier, brighter and more confident
            smile.
          </p>
        </div>

        {/* Horizontal Scroll Snap on Mobile, Clean Grid on Tablet & Desktop */}
        <div className="mt-10 -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 no-scrollbar md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-4">
          {TREATMENTS.map((treatment, index) => (
            <motion.article
              key={treatment.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                duration: 0.45,
                delay: Math.min(index * 0.05, 0.25),
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group glass-surface relative flex w-[285px] shrink-0 snap-start flex-col overflow-hidden rounded-[26px] p-5 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_60px_rgba(21,149,229,0.2)] md:w-auto"
            >
              {/* Subtle Glass Reflection Sheen */}
              <div
                className="pointer-events-none absolute -top-16 -right-16 h-32 w-32 rounded-full bg-white/60 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                aria-hidden="true"
              />

              {/* 3D Dental Illustration */}
              <div className="transition-transform duration-300 group-hover:scale-[1.03]">
                <TreatmentIllustration3D visualKey={treatment.visualKey} />
              </div>

              {/* Icon + Title */}
              <div className="mt-4 flex items-center gap-2.5">
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                    treatment.visualKey === 'emergency'
                      ? 'bg-rose-50 text-rose-600'
                      : 'bg-[#1595E5]/12 text-[#1595E5]'
                  }`}
                >
                  {TREATMENT_ICONS[treatment.visualKey]}
                </span>
                <h3 className="font-display text-lg font-bold tracking-tight text-[#10243B] leading-snug">
                  {treatment.title}
                </h3>
              </div>

              {/* Description */}
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#60758C]">
                {treatment.shortDescription}
              </p>

              {/* Duration & Starting Price */}
              <div className="mt-4 flex items-center justify-between border-t border-[#1595E5]/10 pt-3.5 text-xs font-medium text-[#60758C]">
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  <Clock className="h-3.5 w-3.5 text-[#1595E5]" aria-hidden="true" />
                  {treatment.duration}
                </span>
                <span className="font-display text-sm font-bold text-[#10243B] tabular-nums">
                  From {treatment.startingPrice}
                </span>
              </div>

              {/* Actions */}
              <div className="mt-4 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onSelectTreatment(treatment)}
                  className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#1595E5]/20 bg-white/75 px-3.5 py-2 text-xs font-semibold text-[#10243B] transition-all hover:border-[#1595E5] hover:bg-white hover:text-[#1595E5] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1595E5]"
                >
                  <span>Learn More</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onBookTreatment(treatment.title)}
                  className="btn-toothmate inline-flex min-h-[40px] items-center justify-center rounded-xl px-3.5 py-2 text-xs font-semibold text-white whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1595E5]"
                >
                  Book
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
