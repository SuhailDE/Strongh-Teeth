import React from 'react';

interface ToothLogoProps {
  variant?: 'light' | 'dark';
  className?: string;
  primaryWord?: string;
  accentWord?: string;
  separateWords?: boolean;
}

export const ToothLogo: React.FC<ToothLogoProps> = ({
  variant = 'light',
  className = '',
  primaryWord = 'Tooth',
  accentWord = 'Mate',
  separateWords = false,
}) => {
  const textColor = variant === 'dark' ? 'text-white' : 'text-[#10243B]';

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <span
        className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#1595E5] to-[#55B9F2] shadow-[0_8px_18px_rgba(21,149,229,0.34)]"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 32 32"
          className="h-5 w-5 text-white drop-shadow-[0_1px_2px_rgba(16,36,59,0.2)]"
          fill="none"
        >
          <path
            d="M10.5 5.5C7.4 5.5 5.2 8.2 5.4 11.8C5.6 15.2 7.2 18.2 8.3 22.8C8.9 25.3 10.1 26.8 11.4 26.8C12.7 26.8 13.4 24.4 14.3 21.8C14.8 20.3 15.3 19.6 16 19.6C16.7 19.6 17.2 20.3 17.7 21.8C18.6 24.4 19.3 26.8 20.6 26.8C21.9 26.8 23.1 25.3 23.7 22.8C24.8 18.2 26.4 15.2 26.6 11.8C26.8 8.2 24.6 5.5 21.5 5.5C19.2 5.5 17.7 6.8 16 6.8C14.3 6.8 12.8 5.5 10.5 5.5Z"
            fill="currentColor"
          />
          <path
            d="M9.8 9.2C10.5 8.4 11.7 8.2 12.7 8.5"
            stroke="#55B9F2"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className={`font-display text-xl font-extrabold tracking-tight ${textColor}`}>
        {primaryWord}
        {separateWords ? ' ' : ''}
        <span className="text-[#1595E5]">{accentWord}</span>
      </span>
    </span>
  );
};
