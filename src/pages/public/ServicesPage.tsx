import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import { Search, ArrowRight, Layers } from 'lucide-react';
import {
  Zap, Wrench, Car, Laptop, Smartphone, Sparkles, Cpu, Hammer, Paintbrush,
  HardHat, BookOpen, Camera, PartyPopper, Truck, Scissors, Printer, Palette
} from 'lucide-react';

export const ServicesPage: React.FC = () => {
  const { categories } = useData();
  const [query, setQuery] = useState('');
  const [filterMode, setFilterMode] = useState<'all' | 'popular'>('all');

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Zap': return <Zap className="w-5 h-5 text-amber-500" />;
      case 'Wrench': return <Wrench className="w-5 h-5 text-blue-500" />;
      case 'Car': return <Car className="w-5 h-5 text-red-500" />;
      case 'Laptop': return <Laptop className="w-5 h-5 text-indigo-500" />;
      case 'Smartphone': return <Smartphone className="w-5 h-5 text-violet-500" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5 text-emerald-500" />;
      case 'Cpu': return <Cpu className="w-5 h-5 text-cyan-500" />;
      case 'Hammer': return <Hammer className="w-5 h-5 text-amber-700" />;
      case 'Paintbrush': return <Paintbrush className="w-5 h-5 text-pink-500" />;
      case 'HardHat': return <HardHat className="w-5 h-5 text-orange-500" />;
      case 'BookOpen': return <BookOpen className="w-5 h-5 text-emerald-600" />;
      case 'Camera': return <Camera className="w-5 h-5 text-teal-500" />;
      case 'PartyPopper': return <PartyPopper className="w-5 h-5 text-purple-500" />;
      case 'Truck': return <Truck className="w-5 h-5 text-blue-600" />;
      case 'Scissors': return <Scissors className="w-5 h-5 text-rose-500" />;
      case 'Layers': return <Layers className="w-5 h-5 text-yellow-600" />;
      case 'Printer': return <Printer className="w-5 h-5 text-sky-500" />;
      case 'Palette': return <Palette className="w-5 h-5 text-fuchsia-500" />;
      default: return <Wrench className="w-5 h-5 text-emerald-600" />;
    }
  };

  const filteredCategories = categories.filter(c => {
    const matchesQuery = c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.description.toLowerCase().includes(query.toLowerCase()) ||
      c.nameAm.includes(query) ||
      c.nameOm.toLowerCase().includes(query.toLowerCase());

    if (filterMode === 'popular') {
      return matchesQuery && c.popular;
    }
    return matchesQuery;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 text-left">
      {/* Page Header */}
      <div className="max-w-2xl space-y-2">
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          All Service Categories
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Browse all 18 professional service domains available across Adama and major Ethiopian cities.
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl">
        <div className="w-full sm:w-80 flex items-center gap-2 px-3 py-1.5">
          <Search className="w-4 h-4 text-slate-400 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search categories (e.g. electrical, plumbing, auto)..."
            className="w-full text-xs sm:text-sm bg-transparent focus:outline-none text-slate-900 dark:text-white placeholder:text-slate-400"
          />
        </div>

        {/* Segmented Interactive Filter (Allowed under Zero-Pill rule) */}
        <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg shrink-0">
          <button
            onClick={() => setFilterMode('all')}
            className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
              filterMode === 'all'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            All Categories ({categories.length})
          </button>
          <button
            onClick={() => setFilterMode('popular')}
            className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
              filterMode === 'popular'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            Popular in Adama
          </button>
        </div>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredCategories.map(cat => (
          <Link
            key={cat.id}
            to={`/services/${cat.slug}`}
            className="group p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-emerald-500/50 hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between">
                <div className="w-11 h-11 rounded-lg bg-slate-50 dark:bg-slate-800 flex items-center justify-center group-hover:scale-110 transition-transform">
                  {getCategoryIcon(cat.icon)}
                </div>
                <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                  {cat.providerCount} Pros
                </span>
              </div>

              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                  {cat.name}
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  {cat.nameAm} · {cat.nameOm}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed line-clamp-2">
                  {cat.description}
                </p>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-emerald-700 dark:text-emerald-400">
              <span>View Providers</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};
