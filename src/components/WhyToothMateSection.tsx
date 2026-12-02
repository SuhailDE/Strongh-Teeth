import React from 'react';
import {
  Award,
  CalendarCheck,
  Clock,
  Cpu,
  HeartHandshake,
  Receipt,
} from 'lucide-react';
import { motion } from 'motion/react';
import { WHY_TOOTHMATE, type WhyFeature } from '../data/dentalData';

const FEATURE_ICONS: Record<WhyFeature['iconName'], React.ReactNode> = {
  cpu: <Cpu className="h-6 w-6" aria-hidden="true" />,
  award: <Award className="h-6 w-6" aria-hidden="true" />,
  heart: <HeartHandshake className="h-6 w-6" aria-hidden="true" />,
  receipt: <Receipt className="h-6 w-6" aria-hidden="true" />,
  calendar: <CalendarCheck className="h-6 w-6" aria-hidden="true" />,
  clock: <Clock className="h-6 w-6" aria-hidden="true" />,
};

export const WhyToothMateSection: React.FC = () => {
  return (
    <section id="why-toothmate" className="relative py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-wide text-[#1595E5]">
            The ToothMate Standard
          </p>
          <h2
            className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#10243B] sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Why Patients Choose ToothMate
          </h2>
          <p className="mt-3.5 text-base leading-relaxed text-[#60758C] sm:text-lg">
            Modern clinical precision paired with an unhurried, calming space
            built around transparency and trust.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {WHY_TOOTHMATE.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                duration: 0.45,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group glass-surface rounded-[26px] p-7 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_26px_55px_rgba(21,149,229,0.18)]"
            >
              <div className="neumorph-well flex h-14 w-14 items-center justify-center rounded-2xl text-[#1595E5] transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-105">
                {FEATURE_ICONS[item.iconName]}
              </div>

              <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-[#10243B]">
                {item.title}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-[#60758C] sm:text-[15px]">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
