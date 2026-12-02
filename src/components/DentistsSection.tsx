import React from 'react';
import { Star, UserCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { DENTISTS, type Dentist } from '../data/dentalData';

interface DentistsSectionProps {
  onViewProfile: (dentist: Dentist) => void;
  onBookDentist: (dentistName: string) => void;
}

export const DentistsSection: React.FC<DentistsSectionProps> = ({
  onViewProfile,
  onBookDentist,
}) => {
  return (
    <section id="dentists" className="relative py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-wide text-[#1595E5]">
            Clinical Leadership
          </p>
          <h2
            className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#10243B] sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Meet Our Dental Experts
          </h2>
          <p className="mt-3.5 text-base leading-relaxed text-[#60758C] sm:text-lg">
            Experienced specialists dedicated to gentle, precise care tailored
            to every patient.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {DENTISTS.map((doctor, index) => (
            <motion.article
              key={doctor.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                duration: 0.45,
                delay: index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group glass-surface flex flex-col overflow-hidden rounded-[28px] p-5 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_60px_rgba(21,149,229,0.2)]"
            >
              {/* Doctor Portrait */}
              <div className="relative aspect-square w-full overflow-hidden rounded-[22px] bg-[#D9EEFD]">
                <img
                  src={doctor.image}
                  alt={`${doctor.name}, ${doctor.specialization}`}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#10243B]/25 to-transparent"
                  aria-hidden="true"
                />
              </div>

              {/* Info */}
              <div className="mt-5 flex flex-1 flex-col">
                <h3 className="font-display text-xl font-bold tracking-tight text-[#10243B]">
                  {doctor.name}
                </h3>

                <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-[#60758C]">
                  <span className="font-medium text-[#1595E5]">
                    {doctor.specialization}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{doctor.experience}</span>
                </div>

                {/* Rating & Reviews */}
                <div className="mt-3.5 flex items-center gap-2 text-sm">
                  <div className="flex items-center gap-0.5 text-amber-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-amber-400 text-amber-400"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span className="font-bold text-[#10243B] tabular-nums">
                    {doctor.rating.toFixed(1)}
                  </span>
                  <span className="text-xs text-[#60758C] tabular-nums">
                    ({doctor.reviewCount} reviews)
                  </span>
                </div>

                {/* Buttons */}
                <div className="mt-6 grid grid-cols-2 gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => onViewProfile(doctor)}
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-2xl border border-[#1595E5]/20 bg-white/80 px-3 text-xs sm:text-sm font-semibold text-[#10243B] transition-all hover:border-[#1595E5] hover:bg-white hover:text-[#1595E5] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1595E5]"
                  >
                    <UserCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>View Profile</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onBookDentist(doctor.name)}
                    className="btn-toothmate inline-flex min-h-[44px] items-center justify-center rounded-2xl px-3 text-xs sm:text-sm font-semibold text-white whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1595E5]"
                  >
                    Book Appointment
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
