import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';

interface StatItem {
  target: number;
  suffix: string;
  label: string;
}

const STATS: StatItem[] = [
  { target: 10000, suffix: '+', label: 'Happy Patients' },
  { target: 25, suffix: '+', label: 'Expert Dentists' },
  { target: 15, suffix: '+', label: 'Years Experience' },
  { target: 98, suffix: '%', label: 'Patient Satisfaction' },
];

const AnimatedCounter: React.FC<{ target: number; suffix: string; active: boolean }> = ({
  target,
  suffix,
  active,
}) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setCount(target);
      return;
    }

    let frame = 0;
    const duration = 1200;
    const start = performance.now();

    const step = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(target * eased));
      if (progress < 1) {
        frame = requestAnimationFrame(step);
      }
    };

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [active, target]);

  return (
    <span className="tabular-nums">
      {count.toLocaleString()}
      {suffix}
    </span>
  );
};

export const StatsSection: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section id="about" className="relative py-6 sm:py-10">
      <div ref={ref} className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="glass-surface rounded-[28px] px-6 py-8 sm:px-10 sm:py-10"
        >
          <div className="grid grid-cols-2 gap-y-8 gap-x-6 lg:grid-cols-4 lg:gap-x-8">
            {STATS.map((stat, idx) => (
              <div
                key={stat.label}
                className={`flex flex-col items-center text-center lg:items-start lg:text-left ${
                  idx !== 0 ? 'lg:border-l lg:border-[#1595E5]/12 lg:pl-8' : ''
                }`}
              >
                <div className="font-display text-3xl font-extrabold tracking-tight text-[#10243B] sm:text-4xl">
                  <AnimatedCounter
                    target={stat.target}
                    suffix={stat.suffix}
                    active={inView}
                  />
                </div>
                <p className="mt-1.5 text-sm font-medium text-[#60758C]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
