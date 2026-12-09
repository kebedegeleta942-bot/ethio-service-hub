import React from 'react';
import defaultImage from '../../assets/images/provider_hub_building.jpg';

interface PageHeroProps {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  /** Extra content under the text (breadcrumb, buttons, search...). */
  children?: React.ReactNode;
  /** Optional different background photo. */
  image?: string;
}

/**
 * Banner used at the top of public pages: the same green-tinted photo treatment as the
 * home page hero (dark behind the text on the left, bright photo on the right, soft light glow).
 */
export const PageHero: React.FC<PageHeroProps> = ({ eyebrow, title, subtitle, children, image = defaultImage }) => (
  <section className="relative hero-surface text-white overflow-hidden text-left">
    <img
      src={image}
      alt=""
      aria-hidden="true"
      decoding="async"
      width={1038}
      height={700}
      className="absolute inset-0 w-full h-full object-cover object-center brightness-110 saturate-110 contrast-105"
    />
    {/* Dark only behind the text (left); the photo stays bright on the right */}
    <div
      className="absolute inset-0 bg-linear-to-b from-emerald-950/80 via-emerald-950/55 to-emerald-950/35 lg:bg-linear-to-r lg:from-emerald-950/92 lg:via-emerald-950/60 lg:via-45% lg:to-transparent"
      aria-hidden="true"
    />
    {/* Soft light to lift the photo */}
    <div
      className="absolute inset-0 bg-[radial-gradient(60rem_28rem_at_85%_35%,rgb(255_255_255/0.22),transparent_65%)]"
      aria-hidden="true"
    />
    <div className="absolute inset-0 pattern-tilet opacity-20" aria-hidden="true" />

    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14 lg:py-20">
      <div className="max-w-2xl space-y-4">
        {eyebrow && (
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-gold-400">
            <span className="w-6 h-0.5 bg-gold-400 rounded-full" aria-hidden="true" />
            {eyebrow}
          </span>
        )}
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.1] text-balance">
          {title}
        </h1>
        {subtitle && <p className="text-base sm:text-lg text-emerald-50/90 leading-relaxed">{subtitle}</p>}
        {children}
      </div>
    </div>
  </section>
);
