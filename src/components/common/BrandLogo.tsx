import React from 'react';

interface BrandLogoProps {
  /** Use white text (for dark backgrounds such as the footer). */
  inverted?: boolean;
  className?: string;
}

/** Logo mark + wordmark. The mark is a hub of connected nodes with a check. */
export const BrandLogo: React.FC<BrandLogoProps> = ({ inverted = false, className = '' }) => {
  const ring = inverted ? 'ring-slate-950' : 'ring-white dark:ring-slate-950';
  return (
  <span className={`inline-flex items-center gap-2.5 ${className}`}>
    <span className="relative inline-flex w-9 h-9 items-center justify-center rounded-xl bg-linear-to-br from-emerald-500 to-emerald-800 shadow-md shadow-emerald-900/30">
      <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 12.5l4.2 4.2L19 7" />
      </svg>
      <span className={`absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-gold-400 ring-2 ${ring}`} />
      <span className={`absolute -bottom-0.5 -left-0.5 w-2 h-2 rounded-full bg-habesha-red ring-2 ${ring}`} />
    </span>
    <span className="flex flex-col leading-none text-left">
      <span
        className={`font-display text-[17px] font-extrabold tracking-tight ${
          inverted ? 'text-white' : 'text-slate-900 dark:text-white'
        }`}
      >
        ETHIO SERVICEHUB
      </span>
      <span
        className={`mt-1 text-[9px] font-bold uppercase tracking-[0.22em] ${
          inverted ? 'text-emerald-300' : 'text-emerald-700 dark:text-emerald-400'
        }`}
      >
        Find · Book · Done
      </span>
    </span>
  </span>
);
};
