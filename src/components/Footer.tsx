import React, { useState } from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { ToothLogo } from './ToothLogo';

interface FooterProps {
  onOpenLegal: (type: 'privacy' | 'terms') => void;
  onSelectTreatment: (title: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenLegal,
  onSelectTreatment,
}) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [emailError, setEmailError] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail)) {
      setEmailError('Enter a valid email address.');
      return;
    }
    setEmailError('');
    setSubscribed(true);
    setNewsletterEmail('');
  };

  return (
    <footer className="relative mt-10 bg-[#10243B] text-white">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#55B9F2]/40 to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-[1360px] px-4 pt-16 pb-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Brand & Newsletter */}
          <div className="lg:col-span-4">
            <ToothLogo variant="dark" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              Modern, gentle dental healthcare combining 3D diagnostics,
              experienced specialists, and transparent patient-first care.
            </p>

            {/* Newsletter */}
            <form onSubmit={handleSubscribe} className="mt-6 max-w-sm">
              <label
                htmlFor="footer-newsletter"
                className="block text-xs font-semibold tracking-wide text-slate-200"
              >
                Oral Wellness Tips & Clinic Updates
              </label>
              <div className="mt-2 flex gap-2">
                <input
                  id="footer-newsletter"
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => {
                    setNewsletterEmail(e.target.value);
                    setSubscribed(false);
                  }}
                  placeholder="you@example.com"
                  className="min-h-[44px] flex-1 rounded-xl border border-white/15 bg-white/10 px-3.5 text-sm text-white placeholder:text-slate-400 focus:border-[#55B9F2] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#1595E5] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#55B9F2] cursor-pointer"
                >
                  {subscribed ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <ArrowRight className="h-4 w-4" />
                  )}
                </button>
              </div>
              {emailError && (
                <p className="mt-1.5 text-xs text-rose-300">{emailError}</p>
              )}
              {subscribed && (
                <p className="mt-1.5 text-xs text-[#55B9F2]">
                  Subscribed to ToothMate wellness updates.
                </p>
              )}
            </form>

            {/* Social Links */}
            <div className="mt-6 flex items-center gap-3">
              {[
                { name: 'Instagram', href: '#contact', label: 'IG' },
                { name: 'LinkedIn', href: '#contact', label: 'IN' },
                { name: 'X', href: '#contact', label: 'X' },
              ].map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  aria-label={social.name}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-xs font-bold text-slate-200 transition-colors hover:border-[#55B9F2] hover:text-white"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          {/* 4 Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            <div>
              <h3 className="font-display text-sm font-bold text-white">
                Company
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                <li>
                  <a href="#home" className="hover:text-[#55B9F2] transition-colors">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-[#55B9F2] transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#dentists" className="hover:text-[#55B9F2] transition-colors">
                    Our Dentists
                  </a>
                </li>
                <li>
                  <a href="#why-toothmate" className="hover:text-[#55B9F2] transition-colors">
                    Why ToothMate
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-sm font-bold text-white">
                Treatments
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                {[
                  'Teeth Cleaning',
                  'Teeth Whitening',
                  'Dental Implants',
                  'Orthodontic Braces',
                ].map((title) => (
                  <li key={title}>
                    <button
                      type="button"
                      onClick={() => onSelectTreatment(title)}
                      className="text-left hover:text-[#55B9F2] transition-colors cursor-pointer"
                    >
                      {title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-sm font-bold text-white">
                Resources
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                <li>
                  <a href="#testimonials" className="hover:text-[#55B9F2] transition-colors">
                    Patient Stories
                  </a>
                </li>
                <li>
                  <a href="#book-appointment" className="hover:text-[#55B9F2] transition-colors">
                    Book Visit
                  </a>
                </li>
                <li>
                  <a href="#emergency" className="hover:text-[#55B9F2] transition-colors">
                    Emergency Triage
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-sm font-bold text-white">
                Contact
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                <li>420 Pacific Wellness Plaza</li>
                <li>San Francisco, CA 94108</li>
                <li className="tabular-nums">+1 (415) 555-0148</li>
                <li>care@toothmateclinic.com</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-xs text-slate-400 sm:flex-row">
          <p>© {new Date().getFullYear()} ToothMate Dental Healthcare. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Terms & Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
