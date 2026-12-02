import React, { useCallback, useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { motion } from 'motion/react';
import { BEFORE_AFTER_CASES } from '../data/dentalData';

export const BeforeAfterSection: React.FC = () => {
  const [activeCaseIndex, setActiveCaseIndex] = useState(0);
  const [sliderPos, setSliderPos] = useState(52);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const activeCase = BEFORE_AFTER_CASES[activeCaseIndex];

  const updatePositionFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const ratio = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.max(5, Math.min(95, ratio)));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSliderPos((prev) => Math.max(5, prev - 5));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSliderPos((prev) => Math.min(95, prev + 5));
    }
  };

  return (
    <section className="relative py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Narrative & Case Switcher */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-sm font-semibold tracking-wide text-[#1595E5]">
              Clinical Smile Transformations
            </p>
            <h2
              className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#10243B] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Natural Results You Can See Immediately
            </h2>
            <p className="mt-3.5 text-base leading-relaxed text-[#60758C]">
              Drag the slider to compare pre-treatment enamel shading against
              our gentle, enamel-preserving finishing protocols.
            </p>

            {/* Case Switcher Tabs */}
            <div className="mt-7 flex flex-col gap-3">
              {BEFORE_AFTER_CASES.map((item, idx) => {
                const selected = idx === activeCaseIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveCaseIndex(idx);
                      setSliderPos(52);
                    }}
                    className={`rounded-2xl p-4 text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1595E5] ${
                      selected
                        ? 'glass-surface-strong border-[#1595E5]/40 shadow-[0_16px_36px_rgba(21,149,229,0.16)]'
                        : 'glass-surface opacity-80 hover:opacity-100'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-sm font-bold text-[#10243B] sm:text-base">
                        {item.title}
                      </span>
                      <span className="text-xs font-semibold text-[#1595E5] whitespace-nowrap">
                        {item.duration}
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-medium text-[#60758C]">
                      {item.treatment}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#60758C]">
                      {item.summary}
                    </p>
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Right Draggable Comparison Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="glass-surface-strong rounded-[30px] p-3 sm:p-4">
              <div
                ref={containerRef}
                role="slider"
                tabIndex={0}
                aria-label="Before and after dental transformation slider"
                aria-valuemin={5}
                aria-valuemax={95}
                aria-valuenow={Math.round(sliderPos)}
                onKeyDown={handleKeyDown}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                className="relative aspect-[4/3] w-full select-none overflow-hidden rounded-[22px] bg-[#D6ECFA] touch-none cursor-ew-resize focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1595E5]"
              >
                {/* AFTER Layer (Full width base) */}
                <img
                  src={activeCase.afterImage}
                  alt={`After ${activeCase.treatment}`}
                  referrerPolicy="no-referrer"
                  draggable={false}
                  className="pointer-events-none h-full w-full object-cover brightness-[1.04] contrast-[1.03]"
                />

                {/* BEFORE Layer (Clipped from left to sliderPos) */}
                <div
                  className="pointer-events-none absolute inset-0 overflow-hidden"
                  style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                >
                  <img
                    src={activeCase.afterImage}
                    alt={`Before ${activeCase.treatment}`}
                    referrerPolicy="no-referrer"
                    draggable={false}
                    className="h-full w-full object-cover sepia-[0.34] saturate-[0.8] brightness-[0.88] contrast-[0.94]"
                  />
                </div>

                {/* Before / After Labels */}
                <div className="pointer-events-none absolute top-4 left-4 rounded-xl bg-[#10243B]/75 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                  Before
                </div>
                <div className="pointer-events-none absolute top-4 right-4 rounded-xl bg-[#1595E5]/90 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                  After
                </div>

                {/* Divider Line & Handle */}
                <div
                  className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_12px_rgba(16,36,59,0.4)]"
                  style={{ left: `${sliderPos}%` }}
                >
                  <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#1595E5] text-white shadow-[0_8px_24px_rgba(16,36,59,0.3)]">
                    <MoveHorizontal className="h-5 w-5" aria-hidden="true" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
