import React from 'react';
import { motion } from 'motion/react';
import { HOW_IT_WORKS } from '../data/dentalData';

export const HowItWorksSection: React.FC = () => {
  return (
    <section className="relative py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-wide text-[#1595E5]">
            Seamless Care Journey
          </p>
          <h2
            className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#10243B] sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            How ToothMate Works
          </h2>
          <p className="mt-3.5 text-base leading-relaxed text-[#60758C] sm:text-lg">
            Four clear steps from selecting your treatment to walking out with
            a brighter smile.
          </p>
        </div>

        <div className="relative mt-14">
          {/* Desktop Animated Connecting Line */}
          <div
            className="pointer-events-none absolute top-11 left-[12%] right-[12%] hidden h-[2px] lg:block"
            aria-hidden="true"
          >
            <div className="h-full w-full rounded-full bg-[#1595E5]/15" />
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 origin-left rounded-full bg-gradient-to-r from-[#1595E5] via-[#55B9F2] to-[#1595E5]"
            />
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="glass-surface relative flex flex-col items-start rounded-[26px] p-6 sm:p-7"
              >
                <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#1595E5] to-[#55B9F2] font-display text-base font-extrabold text-white shadow-[0_10px_22px_rgba(21,149,229,0.34)] tabular-nums">
                  {item.step}
                </div>

                <h3 className="mt-5 font-display text-lg font-bold tracking-tight text-[#10243B]">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[#60758C]">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
