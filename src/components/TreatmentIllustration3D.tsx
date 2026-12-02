import React from 'react';
import type { Treatment } from '../data/dentalData';

interface Props {
  visualKey: Treatment['visualKey'];
  className?: string;
}

export const TreatmentIllustration3D: React.FC<Props> = ({
  visualKey,
  className = '',
}) => {
  return (
    <div
      className={`relative flex h-28 w-full items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#F4FAFF] via-[#E5F4FF] to-[#D6EEFF] border border-white/85 shadow-[inset_0_2px_10px_rgba(255,255,255,0.95)] ${className}`}
      aria-hidden="true"
    >
      {/* Ambient specular glow */}
      <div className="pointer-events-none absolute -top-6 right-4 h-20 w-20 rounded-full bg-[#55B9F2]/25 blur-xl" />
      <div className="pointer-events-none absolute -bottom-6 left-4 h-16 w-16 rounded-full bg-[#1595E5]/15 blur-xl" />

      {visualKey === 'cleaning' && (
        <svg viewBox="0 0 120 90" className="h-22 w-28 drop-shadow-[0_10px_16px_rgba(21,149,229,0.22)]">
          <defs>
            <linearGradient id="cleanTooth" x1="20%" y1="0%" x2="80%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="65%" stopColor="#E6F4FF" />
              <stop offset="100%" stopColor="#B8E0FA" />
            </linearGradient>
            <linearGradient id="waterArc" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#55B9F2" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#1595E5" stopOpacity="0.3" />
            </linearGradient>
          </defs>
          <path d="M22 52C28 28 52 18 82 26" stroke="url(#waterArc)" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path
            d="M47 22C38 22 33 29 34 39C35 47 39 54 42 66C43.5 72 46 75 49 75C52 75 53.5 68 55.5 62C57 58 58.5 56 60 56C61.5 56 63 58 64.5 62C66.5 68 68 75 71 75C74 75 76.5 72 78 66C81 54 85 47 86 39C87 29 82 22 73 22C67.5 22 64 25 60 25C56 25 52.5 22 47 22Z"
            fill="url(#cleanTooth)"
            stroke="#FFFFFF"
            strokeWidth="1.5"
          />
          <circle cx="88" cy="30" r="4" fill="#55B9F2" opacity="0.85" />
          <circle cx="96" cy="40" r="2.5" fill="#1595E5" opacity="0.65" />
          <circle cx="29" cy="36" r="3" fill="#FFFFFF" stroke="#55B9F2" strokeWidth="1" />
        </svg>
      )}

      {visualKey === 'whitening' && (
        <svg viewBox="0 0 120 90" className="h-22 w-28 drop-shadow-[0_10px_16px_rgba(21,149,229,0.24)]">
          <defs>
            <radialGradient id="pearlTooth" cx="35%" cy="25%" r="75%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="70%" stopColor="#EEF8FF" />
              <stop offset="100%" stopColor="#C7E7FC" />
            </radialGradient>
          </defs>
          <circle cx="60" cy="46" r="32" fill="#55B9F2" opacity="0.14" />
          <path
            d="M47 21C38 21 33 28 34 38C35 46 39 53 42 65C43.5 71 46 74 49 74C52 74 53.5 67 55.5 61C57 57 58.5 55 60 55C61.5 55 63 57 64.5 61C66.5 67 68 74 71 74C74 74 76.5 71 78 65C81 53 85 46 86 38C87 28 82 21 73 21C67.5 21 64 24 60 24C56 24 52.5 21 47 21Z"
            fill="url(#pearlTooth)"
            stroke="#FFFFFF"
            strokeWidth="1.8"
          />
          <path d="M89 19L91 25L97 27L91 29L89 35L87 29L81 27L87 25Z" fill="#1595E5" />
          <path d="M30 27L31.5 31L35.5 32.5L31.5 34L30 38L28.5 34L24.5 32.5L28.5 31Z" fill="#55B9F2" />
        </svg>
      )}

      {visualKey === 'implants' && (
        <svg viewBox="0 0 120 90" className="h-22 w-28 drop-shadow-[0_10px_16px_rgba(21,149,229,0.22)]">
          <defs>
            <linearGradient id="crownGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#CEEAFD" />
            </linearGradient>
            <linearGradient id="tiGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#60758C" />
              <stop offset="50%" stopColor="#C4D7E8" />
              <stop offset="100%" stopColor="#4A627A" />
            </linearGradient>
          </defs>
          {/* Titanium threaded screw */}
          <rect x="52" y="48" width="16" height="28" rx="6" fill="url(#tiGrad)" />
          <path d="M50 53H70M50 59H70M51 65H69M53 71H67" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" opacity="0.7" />
          {/* Ceramic abutment + crown */}
          <rect x="54" y="41" width="12" height="8" rx="2" fill="#55B9F2" />
          <path
            d="M44 17C38 17 35 23 36 31C37 37 41 42 47 43H73C79 42 83 37 84 31C85 23 82 17 76 17C70 17 65 20 60 20C55 20 50 17 44 17Z"
            fill="url(#crownGrad)"
            stroke="#FFFFFF"
            strokeWidth="1.5"
          />
        </svg>
      )}

      {visualKey === 'braces' && (
        <svg viewBox="0 0 120 90" className="h-22 w-28 drop-shadow-[0_10px_16px_rgba(21,149,229,0.22)]">
          <defs>
            <linearGradient id="alignerGlass" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#B8E2FC" stopOpacity="0.7" />
            </linearGradient>
          </defs>
          {/* Two aligned crystal teeth */}
          <rect x="27" y="25" width="20" height="36" rx="8" fill="#FFFFFF" stroke="#D5ECFC" strokeWidth="1.5" />
          <rect x="50" y="22" width="20" height="40" rx="8" fill="#FFFFFF" stroke="#D5ECFC" strokeWidth="1.5" />
          <rect x="73" y="25" width="20" height="36" rx="8" fill="#FFFFFF" stroke="#D5ECFC" strokeWidth="1.5" />
          {/* Clear aligner archwire & brackets */}
          <path d="M22 43H98" stroke="#1595E5" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="33" y="39" width="8" height="8" rx="2.5" fill="url(#alignerGlass)" stroke="#1595E5" strokeWidth="1.4" />
          <rect x="56" y="39" width="8" height="8" rx="2.5" fill="url(#alignerGlass)" stroke="#1595E5" strokeWidth="1.4" />
          <rect x="79" y="39" width="8" height="8" rx="2.5" fill="url(#alignerGlass)" stroke="#1595E5" strokeWidth="1.4" />
        </svg>
      )}

      {visualKey === 'rootCanal' && (
        <svg viewBox="0 0 120 90" className="h-22 w-28 drop-shadow-[0_10px_16px_rgba(21,149,229,0.22)]">
          <path
            d="M47 19C38 19 33 26 34 36C35 44 39 51 42 65C43.5 71 46 74 49 74C52 74 53.5 67 55.5 61C57 57 58.5 55 60 55C61.5 55 63 57 64.5 61C66.5 67 68 74 71 74C74 74 76.5 71 78 65C81 51 85 44 86 36C87 26 82 19 73 19C67.5 19 64 22 60 22C56 22 52.5 19 47 19Z"
            fill="#FFFFFF"
            stroke="#CBE6FA"
            strokeWidth="1.5"
          />
          {/* Inner precision root pathways */}
          <path
            d="M49 34C50 45 49 57 48 67M71 34C70 45 71 57 72 67"
            stroke="#55B9F2"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="60" cy="36" r="7" fill="#1595E5" opacity="0.16" />
          <circle cx="60" cy="36" r="3.5" fill="#1595E5" />
        </svg>
      )}

      {visualKey === 'cosmetic' && (
        <svg viewBox="0 0 120 90" className="h-22 w-28 drop-shadow-[0_10px_16px_rgba(21,149,229,0.22)]">
          {/* Veneer shell layered beside natural tooth */}
          <path
            d="M44 21C36 21 32 28 33 38C34 48 39 60 44 71C47 75 51 74 54 66C56 60 58 58 60 58C62 58 64 60 66 66C69 74 73 75 76 71C81 60 86 48 87 38C88 28 84 21 76 21C70 21 65 24 60 24C55 24 50 21 44 21Z"
            fill="#FFFFFF"
            stroke="#FFFFFF"
            strokeWidth="1.5"
          />
          <path
            d="M36 26C36 21 43 18 60 18C77 18 84 21 84 26L81 47C76 50 68 51 60 51C52 51 44 50 39 47L36 26Z"
            fill="#55B9F2"
            fillOpacity="0.24"
            stroke="#1595E5"
            strokeWidth="1.5"
          />
          <path d="M44 28C50 25 70 25 76 28" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      )}

      {visualKey === 'pediatric' && (
        <svg viewBox="0 0 120 90" className="h-22 w-28 drop-shadow-[0_10px_16px_rgba(21,149,229,0.22)]">
          {/* Gentle rounded smiling baby tooth */}
          <path
            d="M46 22C37 22 33 29 34 39C35 48 39 54 42 65C43.5 70 46 73 49 73C52 73 53.5 67 55.5 61C57 57 58.5 55 60 55C61.5 55 63 57 64.5 61C66.5 67 68 73 71 73C74 73 76.5 70 78 65C81 54 85 48 86 39C87 29 83 22 74 22C68 22 64 25 60 25C56 25 52 22 46 22Z"
            fill="#FFFFFF"
            stroke="#D6EEFF"
            strokeWidth="1.5"
          />
          <circle cx="51" cy="39" r="2.2" fill="#10243B" />
          <circle cx="69" cy="39" r="2.2" fill="#10243B" />
          <path d="M54 45C56.5 48.5 63.5 48.5 66 45" stroke="#1595E5" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          <circle cx="44" cy="43" r="3" fill="#55B9F2" opacity="0.35" />
          <circle cx="76" cy="43" r="3" fill="#55B9F2" opacity="0.35" />
        </svg>
      )}

      {visualKey === 'emergency' && (
        <svg viewBox="0 0 120 90" className="h-22 w-28 drop-shadow-[0_10px_16px_rgba(225,29,72,0.16)]">
          <path
            d="M47 21C38 21 33 28 34 38C35 46 39 53 42 65C43.5 71 46 74 49 74C52 74 53.5 67 55.5 61C57 57 58.5 55 60 55C61.5 55 63 57 64.5 61C66.5 67 68 74 71 74C74 74 76.5 71 78 65C81 53 85 46 86 38C87 28 82 21 73 21C67.5 21 64 24 60 24C56 24 52.5 21 47 21Z"
            fill="#FFFFFF"
            stroke="#FFFFFF"
            strokeWidth="1.5"
          />
          {/* Medical cross shield */}
          <circle cx="79" cy="27" r="11" fill="#FFE4E8" stroke="#FFFFFF" strokeWidth="2" />
          <path d="M79 22V32M74 27H84" stroke="#E11D48" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      )}
    </div>
  );
};
