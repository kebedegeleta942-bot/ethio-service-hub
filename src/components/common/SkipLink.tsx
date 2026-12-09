import React from 'react';

/** First tab stop on every page: lets keyboard and screen-reader users jump past the navigation. */
export const SkipLink: React.FC = () => (
  <a
    href="#main-content"
    className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2.5 focus:rounded-lg focus:bg-emerald-700 focus:text-white focus:text-sm focus:font-bold focus:shadow-xl"
  >
    Skip to main content
  </a>
);
