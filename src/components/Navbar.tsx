import React, { useEffect, useState } from 'react';
import { Menu, PhoneCall, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ToothLogo } from './ToothLogo';

interface NavbarProps {
  onBookClick: () => void;
  onEmergencyClick: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Treatments', href: '#treatments' },
  { label: 'Dentists', href: '#dentists' },
  { label: 'Why ToothMate', href: '#why-toothmate' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  onBookClick,
  onEmergencyClick,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled ? 'glass-nav-scrolled' : 'glass-nav-top'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-4 px-4 sm:px-6 lg:h-[74px] lg:px-8">
        {/* Left: Strong Teeth logo + tooth icon */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#home');
          }}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1595E5] rounded-xl"
          aria-label="Strong Teeth Home"
        >
          <ToothLogo primaryWord="Strong" accentWord="Teeth" separateWords />
        </a>

        {/* Center: Desktop Nav Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-4 xl:gap-7"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.href);
              }}
              className="group relative py-1 text-[13px] xl:text-sm font-medium text-[#10243B]/80 transition-colors hover:text-[#1595E5] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1595E5] rounded-md"
            >
              {item.label}
              <span className="absolute inset-x-0 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full bg-[#1595E5] transition-transform duration-200 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        {/* Right: Emergency + Book Appointment */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onEmergencyClick}
            className="inline-flex items-center gap-1.5 rounded-2xl border border-rose-200/80 bg-rose-50/80 px-3.5 py-2 text-[13px] font-semibold text-rose-700 transition-all hover:bg-rose-100/90 hover:shadow-[0_8px_18px_rgba(225,29,72,0.12)] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
          >
            <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
            Emergency
          </button>

          <button
            type="button"
            onClick={onBookClick}
            className="btn-toothmate inline-flex items-center justify-center rounded-2xl px-4.5 py-2.5 text-[13px] xl:text-sm font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1595E5] focus-visible:ring-offset-2"
          >
            Book Appointment
          </button>
        </div>

        {/* Mobile Hamburger */}
        <div className="flex lg:hidden items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onEmergencyClick}
            className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50/90 px-3 text-xs font-semibold text-rose-700 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
            Urgent
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/80 bg-white/75 text-[#10243B] shadow-sm transition-colors hover:bg-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1595E5]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="lg:hidden border-t border-white/80 bg-white/90 backdrop-blur-2xl px-4 pb-5 pt-3 shadow-[0_24px_48px_rgba(16,36,59,0.12)]"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className="flex min-h-[44px] items-center rounded-xl px-3.5 text-[15px] font-medium text-[#10243B] transition-colors hover:bg-[#EAF6FF] hover:text-[#1595E5]"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="mt-3 grid grid-cols-2 gap-2.5 border-t border-[#1595E5]/10 pt-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onEmergencyClick();
                }}
                className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-2xl border border-rose-200 bg-rose-50 px-4 text-sm font-semibold text-rose-700 cursor-pointer"
              >
                <PhoneCall className="h-4 w-4" aria-hidden="true" />
                Emergency
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onBookClick();
                }}
                className="btn-toothmate flex min-h-[44px] items-center justify-center rounded-2xl px-4 text-sm font-semibold text-white cursor-pointer"
              >
                Book Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
