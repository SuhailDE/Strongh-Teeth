import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  Lock,
  Mail,
  MessageSquare,
  Phone,
  Stethoscope,
  User,
  Video,
  Building2,
} from 'lucide-react';
import { motion } from 'motion/react';
import { DENTISTS, TREATMENTS } from '../data/dentalData';
import { submitToGoogleSheets } from '../config/googleSheets';

interface AppointmentSectionProps {
  selectedTreatment: string;
  selectedDentist: string;
  onSuccessSubmit: () => void;
}

const TIME_SLOTS = [
  '09:00 AM',
  '10:30 AM',
  '12:00 PM',
  '02:00 PM',
  '03:30 PM',
  '05:00 PM',
];

export const AppointmentSection: React.FC<AppointmentSectionProps> = ({
  selectedTreatment,
  selectedDentist,
  onSuccessSubmit,
}) => {
  const todayStr = useMemo(() => {
    const d = new Date();
    return d.toISOString().split('T')[0];
  }, []);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [dentist, setDentist] = useState(
    selectedDentist || DENTISTS[0].name
  );
  const [treatment, setTreatment] = useState(
    selectedTreatment || TREATMENTS[0].title
  );
  const [date, setDate] = useState(todayStr);
  const [time, setTime] = useState(TIME_SLOTS[1]);
  const [appointmentType, setAppointmentType] = useState<
    'In-Clinic Visit' | 'Video Consultation'
  >('In-Clinic Visit');
  const [message, setMessage] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    if (selectedTreatment) setTreatment(selectedTreatment);
  }, [selectedTreatment]);

  useEffect(() => {
    if (selectedDentist) setDentist(selectedDentist);
  }, [selectedDentist]);

  const activeDentistObj = useMemo(
    () => DENTISTS.find((d) => d.name === dentist) || DENTISTS[0],
    [dentist]
  );

  const activeTreatmentObj = useMemo(
    () => TREATMENTS.find((t) => t.title === treatment) || TREATMENTS[0],
    [treatment]
  );

  const validate = () => {
    const next: Record<string, string> = {};
    if (!name.trim() || name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    if (!phone.trim() || phone.replace(/\D/g, '').length < 7) {
      next.phone = 'Please enter a valid phone number.';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!date) {
      next.date = 'Please pick a preferred date.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (!validate()) return;

    setIsSubmitting(true);
    try {
      await submitToGoogleSheets({
        formType: 'Appointment',
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim(),
        dentist,
        treatment,
        date,
        time,
        appointmentType,
        message: message.trim(),
        submittedAt: new Date().toISOString(),
      });

      setName('');
      setPhone('');
      setEmail('');
      setMessage('');
      setErrors({});
      onSuccessSubmit();
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? `Unable to submit appointment request (${err.message}). Please try again or call our desk.`
          : 'Unable to submit appointment request right now. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="book-appointment" className="relative py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="glass-surface-strong overflow-hidden rounded-[32px] p-6 sm:p-10 lg:p-12"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Info & Live Pricing Summary */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <p className="text-sm font-semibold tracking-wide text-[#1595E5]">
                  Reserve Your Visit
                </p>
                <h2
                  className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#10243B] sm:text-4xl"
                  style={{ textWrap: 'balance' }}
                >
                  Book Your Dental Appointment
                </h2>
                <p className="mt-3.5 text-base leading-relaxed text-[#60758C]">
                  Choose an in-clinic suite visit or connect remotely via video
                  consultation. Our coordinator confirms every booking quickly.
                </p>

                {/* Live Cost & Specialist Estimator */}
                <div className="mt-8 rounded-[24px] border border-white/90 bg-white/65 p-6 shadow-[0_14px_34px_rgba(70,140,180,0.1)]">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#60758C]">
                    Estimated Visit Summary
                  </p>

                  <div className="mt-4 space-y-3 border-b border-[#1595E5]/12 pb-4 text-sm">
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-[#60758C]">Selected Treatment</span>
                      <span className="font-semibold text-[#10243B] text-right">
                        {activeTreatmentObj.title}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-[#60758C]">Specialist</span>
                      <span className="font-semibold text-[#10243B] text-right">
                        {activeDentistObj.name}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-[#60758C]">Consultation Fee</span>
                      <span className="font-semibold text-[#10243B] tabular-nums">
                        {appointmentType === 'Video Consultation'
                          ? '$45'
                          : `$${activeDentistObj.consultationFee}`}
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 flex items-baseline justify-between">
                    <span className="text-sm font-medium text-[#60758C]">
                      Treatment Starting At
                    </span>
                    <span className="font-display text-2xl font-extrabold text-[#1595E5] tabular-nums">
                      {activeTreatmentObj.startingPrice}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-start gap-2.5 text-xs leading-relaxed text-[#60758C]">
                <Lock
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#1595E5]"
                  aria-hidden="true"
                />
                <span>
                  Your information is securely submitted for appointment
                  processing. No payment is charged until your visit.
                </span>
              </div>
            </div>

            {/* Right Booking Form */}
            <form
              onSubmit={handleSubmit}
              noValidate
              className="lg:col-span-7 space-y-5"
            >
              {submitError && (
                <div
                  role="alert"
                  className="flex items-start gap-3 rounded-2xl border border-rose-200 bg-rose-50/90 p-4 text-sm text-rose-800"
                >
                  <AlertCircle
                    className="mt-0.5 h-5 w-5 shrink-0 text-rose-600"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold">Submission Failed</p>
                    <p className="mt-0.5 text-xs text-rose-700">{submitError}</p>
                  </div>
                </div>
              )}

              {/* Appointment Type Segmented Selector */}
              <div>
                <label className="mb-2 block text-xs font-semibold text-[#10243B]">
                  Appointment Type
                </label>
                <div className="grid grid-cols-2 gap-2.5 rounded-2xl border border-white/85 bg-[#EAF6FF]/75 p-1.5">
                  {(
                    [
                      {
                        label: 'In-Clinic Visit',
                        icon: <Building2 className="h-4 w-4" aria-hidden="true" />,
                      },
                      {
                        label: 'Video Consultation',
                        icon: <Video className="h-4 w-4" aria-hidden="true" />,
                      },
                    ] as const
                  ).map((opt) => {
                    const active = appointmentType === opt.label;
                    return (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => setAppointmentType(opt.label)}
                        className={`flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-3 text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap ${
                          active
                            ? 'bg-white text-[#1595E5] shadow-[0_6px_16px_rgba(21,149,229,0.16)]'
                            : 'text-[#60758C] hover:text-[#10243B]'
                        }`}
                      >
                        {opt.icon}
                        <span>{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Name & Phone */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="mb-1.5 block text-xs font-semibold text-[#10243B]"
                  >
                    Full Name
                  </label>
                  <div className="relative">
                    <User
                      className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#60758C]"
                      aria-hidden="true"
                    />
                    <input
                      id="booking-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Morgan"
                      className={`glass-input w-full rounded-2xl py-3 pr-4 pl-10 text-sm text-[#10243B] placeholder:text-[#60758C]/65 ${
                        errors.name ? 'border-rose-400' : ''
                      }`}
                    />
                  </div>
                  {errors.name && (
                    <p className="mt-1 text-xs font-medium text-rose-600">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-phone"
                    className="mb-1.5 block text-xs font-semibold text-[#10243B]"
                  >
                    Phone Number
                  </label>
                  <div className="relative">
                    <Phone
                      className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#60758C]"
                      aria-hidden="true"
                    />
                    <input
                      id="booking-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (555) 234-5678"
                      className={`glass-input w-full rounded-2xl py-3 pr-4 pl-10 text-sm text-[#10243B] placeholder:text-[#60758C]/65 ${
                        errors.phone ? 'border-rose-400' : ''
                      }`}
                    />
                  </div>
                  {errors.phone && (
                    <p className="mt-1 text-xs font-medium text-rose-600">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="booking-email"
                  className="mb-1.5 block text-xs font-semibold text-[#10243B]"
                >
                  Email Address
                </label>
                <div className="relative">
                  <Mail
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#60758C]"
                    aria-hidden="true"
                  />
                  <input
                    id="booking-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@example.com"
                    className={`glass-input w-full rounded-2xl py-3 pr-4 pl-10 text-sm text-[#10243B] placeholder:text-[#60758C]/65 ${
                      errors.email ? 'border-rose-400' : ''
                    }`}
                  />
                </div>
                {errors.email && (
                  <p className="mt-1 text-xs font-medium text-rose-600">
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Dentist & Treatment */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="booking-dentist"
                    className="mb-1.5 block text-xs font-semibold text-[#10243B]"
                  >
                    Select Dentist
                  </label>
                  <div className="relative">
                    <Stethoscope
                      className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#60758C]"
                      aria-hidden="true"
                    />
                    <select
                      id="booking-dentist"
                      value={dentist}
                      onChange={(e) => setDentist(e.target.value)}
                      className="glass-input w-full appearance-none rounded-2xl py-3 pr-8 pl-10 text-sm text-[#10243B]"
                    >
                      {DENTISTS.map((d) => (
                        <option key={d.id} value={d.name}>
                          {d.name} ({d.specialization})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-treatment"
                    className="mb-1.5 block text-xs font-semibold text-[#10243B]"
                  >
                    Select Treatment
                  </label>
                  <div className="relative">
                    <CheckCircle2
                      className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#60758C]"
                      aria-hidden="true"
                    />
                    <select
                      id="booking-treatment"
                      value={treatment}
                      onChange={(e) => setTreatment(e.target.value)}
                      className="glass-input w-full appearance-none rounded-2xl py-3 pr-8 pl-10 text-sm text-[#10243B]"
                    >
                      {TREATMENTS.map((t) => (
                        <option key={t.id} value={t.title}>
                          {t.title} ({t.startingPrice})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Date & Time */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="booking-date"
                    className="mb-1.5 block text-xs font-semibold text-[#10243B]"
                  >
                    Preferred Date
                  </label>
                  <div className="relative">
                    <Calendar
                      className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#60758C]"
                      aria-hidden="true"
                    />
                    <input
                      id="booking-date"
                      type="date"
                      min={todayStr}
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className={`glass-input w-full rounded-2xl py-3 pr-4 pl-10 text-sm text-[#10243B] tabular-nums ${
                        errors.date ? 'border-rose-400' : ''
                      }`}
                    />
                  </div>
                  {errors.date && (
                    <p className="mt-1 text-xs font-medium text-rose-600">
                      {errors.date}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-time"
                    className="mb-1.5 block text-xs font-semibold text-[#10243B]"
                  >
                    Preferred Time
                  </label>
                  <div className="relative">
                    <Clock
                      className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#60758C]"
                      aria-hidden="true"
                    />
                    <select
                      id="booking-time"
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="glass-input w-full appearance-none rounded-2xl py-3 pr-8 pl-10 text-sm text-[#10243B] tabular-nums"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Message / Notes */}
              <div>
                <label
                  htmlFor="booking-notes"
                  className="mb-1.5 block text-xs font-semibold text-[#10243B]"
                >
                  Message / Notes (Optional)
                </label>
                <div className="relative">
                  <MessageSquare
                    className="pointer-events-none absolute top-3.5 left-3.5 h-4 w-4 text-[#60758C]"
                    aria-hidden="true"
                  />
                  <textarea
                    id="booking-notes"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share sensitivity concerns, symptoms, or scheduling preferences..."
                    className="glass-input w-full rounded-2xl py-3 pr-4 pl-10 text-sm text-[#10243B] placeholder:text-[#60758C]/65"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-toothmate flex min-h-[52px] w-full items-center justify-center rounded-[18px] px-6 py-3.5 text-base font-semibold text-white cursor-pointer disabled:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1595E5] focus-visible:ring-offset-2"
              >
                {isSubmitting ? 'Submitting Request...' : 'Confirm Appointment'}
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
