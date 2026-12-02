import React from 'react';
import {
  Award,
  CheckCircle2,
  Clock,
  Globe,
  Star,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { Dentist, Treatment } from '../data/dentalData';
import { TreatmentIllustration3D } from './TreatmentIllustration3D';

interface TreatmentModalProps {
  treatment: Treatment | null;
  onClose: () => void;
  onBook: (title: string) => void;
}

export const TreatmentModal: React.FC<TreatmentModalProps> = ({
  treatment,
  onClose,
  onBook,
}) => {
  return (
    <AnimatePresence>
      {treatment && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="treatment-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#10243B]/45 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="glass-surface-strong relative z-10 w-full max-w-lg rounded-[30px] p-6 sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-xl bg-white/80 text-[#10243B] hover:bg-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <TreatmentIllustration3D visualKey={treatment.visualKey} className="h-32" />

            <h3
              id="treatment-modal-title"
              className="mt-5 font-display text-2xl font-extrabold text-[#10243B]"
            >
              {treatment.title}
            </h3>

            <div className="mt-1.5 flex items-center gap-3 text-sm font-medium text-[#60758C]">
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <Clock className="h-4 w-4 text-[#1595E5]" />
                {treatment.duration}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-bold text-[#1595E5] tabular-nums">
                Starting at {treatment.startingPrice}
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#60758C]">
              {treatment.fullDescription}
            </p>

            <div className="mt-5 space-y-2">
              {treatment.highlights.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[#10243B]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1595E5]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <p className="mt-4 rounded-2xl bg-[#EAF6FF] px-4 py-3 text-xs font-medium text-[#10243B]">
              Ideal for: {treatment.idealFor}
            </p>

            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[46px] flex-1 rounded-2xl border border-[#1595E5]/20 bg-white/80 px-4 text-sm font-semibold text-[#10243B] hover:bg-white cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  onBook(treatment.title);
                  onClose();
                }}
                className="btn-toothmate min-h-[46px] flex-1 rounded-2xl px-4 text-sm font-semibold text-white cursor-pointer"
              >
                Book Treatment
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

interface DentistModalProps {
  dentist: Dentist | null;
  onClose: () => void;
  onBook: (name: string) => void;
}

export const DentistModal: React.FC<DentistModalProps> = ({
  dentist,
  onClose,
  onBook,
}) => {
  return (
    <AnimatePresence>
      {dentist && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dentist-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#10243B]/45 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="glass-surface-strong relative z-10 w-full max-w-lg rounded-[30px] p-6 sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close profile"
              className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-xl bg-white/80 text-[#10243B] hover:bg-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-4">
              <img
                src={dentist.image}
                alt={dentist.name}
                referrerPolicy="no-referrer"
                className="h-20 w-20 rounded-2xl object-cover object-top border-2 border-white shadow-md"
              />
              <div>
                <h3
                  id="dentist-modal-title"
                  className="font-display text-xl font-extrabold text-[#10243B]"
                >
                  {dentist.name}
                </h3>
                <p className="text-sm font-semibold text-[#1595E5]">
                  {dentist.specialization}
                </p>
                <div className="mt-1 flex items-center gap-1.5 text-xs text-[#60758C]">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  <span className="font-bold text-[#10243B] tabular-nums">
                    {dentist.rating.toFixed(1)}
                  </span>
                  <span className="tabular-nums">
                    ({dentist.reviewCount} reviews)
                  </span>
                  <span>·</span>
                  <span>{dentist.experience}</span>
                </div>
              </div>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#60758C]">
              {dentist.bio}
            </p>

            <div className="mt-5 space-y-2.5 rounded-2xl bg-white/70 p-4 text-xs text-[#10243B]">
              <div className="flex items-center gap-2">
                <Award className="h-4 w-4 shrink-0 text-[#1595E5]" />
                <span>{dentist.education}</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="h-4 w-4 shrink-0 text-[#1595E5]" />
                <span>Languages: {dentist.languages.join(', ')}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0 text-[#1595E5]" />
                <span>{dentist.availability}</span>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-xs font-semibold text-[#1595E5]">
              {dentist.specialties.map((spec, idx) => (
                <React.Fragment key={spec}>
                  <span>{spec}</span>
                  {idx < dentist.specialties.length - 1 && (
                    <span className="text-[#60758C]" aria-hidden="true">
                      ·
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>

            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[46px] flex-1 rounded-2xl border border-[#1595E5]/20 bg-white/80 px-4 text-sm font-semibold text-[#10243B] hover:bg-white cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  onBook(dentist.name);
                  onClose();
                }}
                className="btn-toothmate min-h-[46px] flex-1 rounded-2xl px-4 text-sm font-semibold text-white cursor-pointer"
              >
                Book Appointment
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

interface SuccessModalProps {
  open: boolean;
  onDone: () => void;
  onBookAnother: () => void;
}

export const AppointmentSuccessModal: React.FC<SuccessModalProps> = ({
  open,
  onDone,
  onBookAnother,
}) => {
  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="success-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onDone}
            className="fixed inset-0 bg-[#10243B]/45 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 14 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="glass-surface-strong relative z-10 w-full max-w-md rounded-[32px] p-7 text-center sm:p-9"
          >
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 shadow-[0_12px_28px_rgba(16,185,129,0.2)]">
              <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
            </div>

            <h3
              id="success-modal-title"
              className="mt-5 font-display text-2xl font-extrabold text-[#10243B]"
            >
              ✓ Appointment Request Submitted
            </h3>

            <p className="mt-2.5 text-sm leading-relaxed text-[#60758C]">
              Thank you! Our dental care team will contact you shortly.
            </p>

            <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
              <button
                type="button"
                onClick={onDone}
                className="btn-toothmate min-h-[46px] flex-1 rounded-2xl px-4 text-sm font-semibold text-white cursor-pointer"
              >
                Done
              </button>
              <button
                type="button"
                onClick={onBookAnother}
                className="min-h-[46px] flex-1 rounded-2xl border border-[#1595E5]/20 bg-white/85 px-4 text-sm font-semibold text-[#10243B] hover:bg-white cursor-pointer"
              >
                Book Another Appointment
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

interface LegalModalProps {
  type: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ type, onClose }) => {
  return (
    <AnimatePresence>
      {type && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#10243B]/45 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="glass-surface-strong relative z-10 w-full max-w-lg rounded-[28px] p-6 sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close legal dialog"
              className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-xl bg-white/80 text-[#10243B] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
            <h3 className="font-display text-xl font-extrabold text-[#10243B]">
              {type === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#60758C]">
              {type === 'privacy'
                ? 'ToothMate Dental Healthcare respects patient confidentiality. Contact and appointment details submitted through this site are used solely for scheduling dental consultations, clinical triage, and follow-up care communication.'
                : 'Appointment requests are subject to specialist availability confirmation. Treatment prices displayed are starting estimates prior to diagnostic examination. Urgent dental triage is prioritized daily.'}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="btn-toothmate mt-6 min-h-[44px] w-full rounded-2xl text-sm font-semibold text-white cursor-pointer"
            >
              Understood
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
