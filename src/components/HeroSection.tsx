import React from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';
import { motion } from 'motion/react';

interface HeroSectionProps {
  onBookClick: () => void;
  onExploreClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onBookClick,
  onExploreClick,
}) => {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      {/* Soft Icy-Blue Ambient Rays & Drifting Orbs */}
      <div
        className="pointer-events-none absolute -top-28 left-1/2 h-[540px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(85,185,242,0.28),transparent_70%)] blur-3xl animate-ambient-glow"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-24 -left-24 h-72 w-72 rounded-full bg-[#55B9F2]/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-[#1595E5]/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Content Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 lg:pr-4"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-white/90 bg-white/65 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#1595E5] shadow-[0_8px_24px_rgba(21,149,229,0.12)] backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Advanced Dental Care</span>
            </div>

            <h1
              className="mt-6 font-display font-extrabold tracking-tight text-[#10243B]"
              style={{
                fontSize: 'clamp(2.5rem, 4.6vw, 4.1rem)',
                lineHeight: 1.07,
                textWrap: 'balance',
              }}
            >
              Bright Smile.
              <br />
              <span className="bg-gradient-to-r from-[#1595E5] to-[#55B9F2] bg-clip-text text-transparent">
                Brighter You.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#60758C] sm:text-lg">
              Experience advanced dental care with modern technology, trusted
              specialists and a gentle approach designed around your smile.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={onBookClick}
                className="btn-toothmate inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[18px] px-7 py-3.5 text-[15px] font-semibold text-white whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1595E5] focus-visible:ring-offset-2"
              >
                <span>Book Appointment</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onExploreClick}
                className="glass-surface inline-flex min-h-[48px] items-center justify-center rounded-[18px] px-6 py-3.5 text-[15px] font-semibold text-[#10243B] transition-all hover:-translate-y-0.5 hover:bg-white/85 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1595E5]"
              >
                Explore Treatments
              </button>
            </div>

            {/* Patient Trust Rating */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5 pt-2">
              <div
                className="flex items-center gap-1 text-amber-400"
                aria-label="5 out of 5 stars"
              >
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-amber-400 text-amber-400"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <p className="text-sm font-medium text-[#60758C]">
                Trusted by{' '}
                <span className="font-semibold text-[#10243B] tabular-nums">
                  10,000+
                </span>{' '}
                happy patients
              </p>
            </div>
          </motion.div>

          {/* Right Column: Glassmorphism 3D Tooth Composition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative lg:col-span-6"
          >
            <div className="relative mx-auto flex aspect-square max-w-[540px] items-center justify-center">
              {/* Outer Rotating Orbital Rings */}
              <div
                className="pointer-events-none absolute inset-4 rounded-full border border-dashed border-[#1595E5]/20 animate-orbit-slow"
                aria-hidden="true"
              >
                <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-[#55B9F2] shadow-[0_0_12px_rgba(85,185,242,0.85)]" />
              </div>
              <div
                className="pointer-events-none absolute inset-12 rounded-full border border-[#55B9F2]/30 animate-orbit-reverse"
                aria-hidden="true"
              >
                <span className="absolute -bottom-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#1595E5] shadow-[0_0_10px_rgba(21,149,229,0.8)]" />
              </div>

              {/* Translucent Floating Glass Bubbles */}
              <div
                className="pointer-events-none absolute top-10 left-8 h-14 w-14 rounded-full border border-white/90 bg-white/45 backdrop-blur-md shadow-[0_12px_28px_rgba(85,185,242,0.22)] animate-float-bubble"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute bottom-16 right-8 h-10 w-10 rounded-full border border-white/85 bg-[#55B9F2]/20 backdrop-blur-md animate-float-bubble-delayed"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute top-1/3 right-4 h-5 w-5 rounded-full bg-[#1595E5]/30 blur-[1px] animate-float-bubble"
                aria-hidden="true"
              />

              {/* Central Frosted Glass Stage Holding 3D Tooth */}
              <div className="glass-surface-strong relative flex h-[74%] w-[74%] items-center justify-center overflow-hidden rounded-[36px] p-4 sm:p-6">
                <div
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.9),rgba(234,246,255,0.3)_60%,rgba(85,185,242,0.12))]"
                  aria-hidden="true"
                />
                <div className="relative h-full w-full overflow-hidden rounded-[26px] bg-[#EAF6FF] animate-float-gentle">
                  <img
                    src="/src/assets/images/hero_tooth_3d_1796137536883.jpg"
                    alt="3D glossy white anatomical molar tooth illustration"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                  {/* Soft Vignette Blend */}
                  <div
                    className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/60"
                    aria-hidden="true"
                  />
                </div>
              </div>

              {/* Floating Glass Card 1: 98% Patient Satisfaction */}
              <div className="glass-surface-strong absolute top-4 left-0 sm:top-8 sm:-left-2 flex items-center gap-3 rounded-2xl px-3.5 py-2.5 sm:px-4 sm:py-3 animate-float-gentle">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#1595E5]/12 text-[#1595E5]">
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display text-sm font-bold text-[#10243B] tabular-nums leading-tight">
                    98%
                  </p>
                  <p className="text-[11px] font-medium text-[#60758C] whitespace-nowrap">
                    Patient Satisfaction
                  </p>
                </div>
              </div>

              {/* Floating Glass Card 2: Certified Dentists */}
              <div className="glass-surface-strong absolute top-1/2 -right-1 sm:-right-4 -translate-y-1/2 flex items-center gap-3 rounded-2xl px-3.5 py-2.5 sm:px-4 sm:py-3 animate-float-bubble-delayed">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#55B9F2]/20 text-[#1595E5]">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display text-xs sm:text-sm font-bold text-[#10243B] whitespace-nowrap leading-tight">
                    Certified Dentists
                  </p>
                  <p className="text-[11px] font-medium text-[#60758C] whitespace-nowrap">
                    Board Specialists
                  </p>
                </div>
              </div>

              {/* Floating Glass Card 3: 24/7 Emergency Support */}
              <div className="glass-surface-strong absolute bottom-3 left-4 sm:bottom-6 sm:left-6 flex items-center gap-3 rounded-2xl px-3.5 py-2.5 sm:px-4 sm:py-3 animate-float-bubble">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display text-xs sm:text-sm font-bold text-[#10243B] whitespace-nowrap leading-tight">
                    24/7 Emergency Support
                  </p>
                  <p className="text-[11px] font-medium text-[#60758C] whitespace-nowrap">
                    Same-Day Triage
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
