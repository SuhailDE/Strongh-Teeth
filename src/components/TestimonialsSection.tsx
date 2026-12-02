import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/dentalData';

export const TestimonialsSection: React.FC = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToCard = (index: number) => {
    const clamped = Math.max(0, Math.min(TESTIMONIALS.length - 1, index));
    setActiveIndex(clamped);
    const track = trackRef.current;
    if (!track) return;
    const child = track.children[clamped] as HTMLElement | undefined;
    if (child) {
      track.scrollTo({
        left: child.offsetLeft - track.offsetLeft,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="testimonials" className="relative py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="text-sm font-semibold tracking-wide text-[#1595E5]">
              Patient Stories
            </p>
            <h2
              className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#10243B] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Smiles Shared by Our Patients
            </h2>
          </div>

          {/* Slider Controls */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => scrollToCard(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous testimonial"
              className="glass-surface inline-flex h-11 w-11 items-center justify-center rounded-2xl text-[#10243B] transition-all hover:bg-white disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1595E5]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollToCard(activeIndex + 1)}
              disabled={activeIndex >= TESTIMONIALS.length - 1}
              aria-label="Next testimonial"
              className="glass-surface inline-flex h-11 w-11 items-center justify-center rounded-2xl text-[#10243B] transition-all hover:bg-white disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1595E5]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Horizontal Carousel */}
        <div
          ref={trackRef}
          onScroll={(e) => {
            const el = e.currentTarget;
            const approxIndex = Math.round(el.scrollLeft / 360);
            if (approxIndex >= 0 && approxIndex < TESTIMONIALS.length) {
              setActiveIndex(approxIndex);
            }
          }}
          className="mt-10 -mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-6 no-scrollbar sm:mx-0 sm:px-0"
        >
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="glass-surface flex w-[86vw] max-w-[390px] shrink-0 snap-start flex-col justify-between rounded-[28px] p-6 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-0.5 text-amber-400">
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-amber-400 text-amber-400"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <Quote
                    className="h-5 w-5 text-[#1595E5]/30"
                    aria-hidden="true"
                  />
                </div>

                <p className="mt-4 text-[15px] leading-relaxed text-[#10243B]">
                  “{item.quote}”
                </p>
              </div>

              <div className="mt-6 border-t border-[#1595E5]/10 pt-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#1595E5] to-[#55B9F2] font-display text-sm font-bold text-white shadow-sm">
                    {item.initials}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-display text-sm font-bold text-[#10243B]">
                      {item.name}
                    </p>
                    <p className="truncate text-xs text-[#60758C]">
                      {item.treatment} · {item.visitDate}
                    </p>
                  </div>
                </div>
                <p className="mt-3 text-xs font-semibold text-[#1595E5]">
                  Outcome: {item.outcome}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Carousel Indicators */}
        <div className="mt-2 flex items-center justify-center gap-2">
          {TESTIMONIALS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToCard(idx)}
              aria-label={`View testimonial from ${item.name}`}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                idx === activeIndex
                  ? 'w-7 bg-[#1595E5]'
                  : 'w-2 bg-[#1595E5]/25 hover:bg-[#1595E5]/50'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
