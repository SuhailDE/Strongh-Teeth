import React from 'react';
import { ArrowRight, Check, Clock, Layers, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface FeaturedWhiteningSectionProps {
  onBookWhitening: () => void;
}

const BENEFITS = [
  'Safe & Painless',
  'Instant Visible Results',
  'Long Lasting Effect',
  'Dentist Supervised',
];

export const FeaturedWhiteningSection: React.FC<
  FeaturedWhiteningSectionProps
> = ({ onBookWhitening }) => {
  return (
    <section className="relative py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="glass-surface-strong overflow-hidden rounded-[32px] p-6 sm:p-10 lg:p-14"
        >
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: 3D Whitening Tooth Illustration */}
            <div className="relative lg:col-span-5">
              <div className="relative mx-auto aspect-square max-w-[420px] overflow-hidden rounded-[28px] border border-white/90 bg-[#EAF6FF] shadow-[0_20px_50px_rgba(70,140,180,0.18)]">
                <img
                  src="/src/assets/images/whitening_tooth_3d_1796137537670.jpg"
                  alt="3D pearlescent white tooth surrounded by gentle blue light waves"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                />
                <div
                  className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/70"
                  aria-hidden="true"
                />
              </div>
            </div>

            {/* Right: Content & Specs */}
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold tracking-wide text-[#1595E5]">
                Featured Treatment · Professional Teeth Whitening
              </p>

              <h2
                className="mt-2.5 font-display text-3xl font-extrabold tracking-tight text-[#10243B] sm:text-4xl lg:text-[42px] lg:leading-[1.12]"
                style={{ textWrap: 'balance' }}
              >
                Whiter Teeth.{' '}
                <span className="text-[#1595E5]">Confident You.</span>
              </h2>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#60758C]">
                Our clinical LED enamel brightening pairs cold blue-spectrum
                activation with soothing hydroxyapatite minerals to lift deep
                discoloration safely—revealing up to six shades brighter enamel
                without post-visit sensitivity.
              </p>

              {/* Feature Checklist */}
              <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {BENEFITS.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-center gap-2.5 text-sm font-semibold text-[#10243B]"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1595E5]/12 text-[#1595E5]">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>

              {/* Spec Strip */}
              <div className="mt-8 grid grid-cols-3 gap-3 rounded-2xl border border-white/85 bg-white/60 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] sm:gap-6 sm:p-5">
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-medium text-[#60758C]">
                    <Clock className="h-3.5 w-3.5 text-[#1595E5]" aria-hidden="true" />
                    <span>Duration</span>
                  </div>
                  <p className="mt-1 font-display text-sm font-bold text-[#10243B] sm:text-base tabular-nums">
                    45–60 min
                  </p>
                </div>

                <div className="border-l border-[#1595E5]/15 pl-3 sm:pl-6">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-[#60758C]">
                    <Layers className="h-3.5 w-3.5 text-[#1595E5]" aria-hidden="true" />
                    <span>Sessions</span>
                  </div>
                  <p className="mt-1 font-display text-sm font-bold text-[#10243B] sm:text-base tabular-nums">
                    1–2
                  </p>
                </div>

                <div className="border-l border-[#1595E5]/15 pl-3 sm:pl-6">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-[#60758C]">
                    <Sparkles className="h-3.5 w-3.5 text-[#1595E5]" aria-hidden="true" />
                    <span>Results</span>
                  </div>
                  <p className="mt-1 font-display text-sm font-bold text-[#10243B] sm:text-base">
                    Instant
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={onBookWhitening}
                  className="btn-toothmate inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[18px] px-7 py-3.5 text-[15px] font-semibold text-white whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1595E5] focus-visible:ring-offset-2"
                >
                  <span>Book This Treatment</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
