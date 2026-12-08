import React from 'react';
import { ShieldCheck, Target, HeartHandshake, MapPin } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16 text-left">
      <div className="max-w-3xl space-y-4">
        <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
          About ServiceHub
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
          Building the Digital Backbone for Ethiopian Craftsmanship & Local Services
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          ETHIO SERVICEHUB was founded to solve a pervasive problem across Ethiopian cities: the friction of finding verified, skilled, and honest service professionals when you need them most.
        </p>
      </div>

      {/* Origin in Adama */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 sm:p-12">
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-400">
            <MapPin className="w-4 h-4" />
            <span>Started in Adama, Oromia</span>
          </div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            Why We Began in Adama
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Adama is one of Ethiopia's fastest-growing commercial and industrial crossroads, home to the prestigious Adama Science and Technology University (ASTU), modern residential developments, and thriving trade corridors along Wonji Road and Posta Bet.
          </p>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            By building a localized, trustworthy service infrastructure here first, we provide a model for modern service marketplaces designed for Ethiopian cities, with multilingual support in Afaan Oromo, Amharic, and English.
          </p>
        </div>

        <div className="rounded-xl overflow-hidden shadow-lg border border-slate-200 dark:border-slate-800">
          <img
            src="/src/assets/images/service_electronics_1790408462371.jpg"
            alt="Ethiopian technician workshop"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>

      {/* Core Values */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-3">
          <ShieldCheck className="w-8 h-8 text-emerald-600" />
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            Dignity of Skilled Labor
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            We empower independent carpenters, electricians, masons, and technicians with digital visibility, verified credentials, and direct client access without middleman exploitation.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-3">
          <Target className="w-8 h-8 text-amber-500" />
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            Transparent Pricing in ETB
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Clear starting prices, honest quotes, and direct settlements without arbitrary markups or hidden fees.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-3">
          <HeartHandshake className="w-8 h-8 text-emerald-600" />
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            Community Accountability
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Authentic customer reviews build long-term reputation for diligent craftsmen and give homeowners confidence and peace of mind.
          </p>
        </div>
      </div>
    </div>
  );
};
