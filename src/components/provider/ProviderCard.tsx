import React from 'react';
import { Link } from 'react-router-dom';
import { Provider } from '../../types';
import { useData } from '../../context/DataContext';
import { useLanguage } from '../../context/LanguageContext';
import { Star, ShieldCheck, Heart, MapPin, Briefcase } from 'lucide-react';
import { Button } from '../common/Button';

interface ProviderCardProps {
  provider: Provider;
  onRequestBooking?: (provider: Provider) => void;
}

export const ProviderCard: React.FC<ProviderCardProps> = ({ provider, onRequestBooking }) => {
  const { toggleFavoriteProvider } = useData();
  const { formatCurrency, t } = useLanguage();
  const firstService = provider.services?.[0];

  return (
    <div className="group relative bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 hover:border-emerald-500/40 dark:hover:border-emerald-500/40 transition-all duration-200 hover:shadow-md flex flex-col justify-between text-left">
      <div>
        {/* Top Header with Avatar, Details, and Favorite */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3.5">
            <Link to={`/providers/${provider.id}`} className="relative shrink-0">
              <img
                src={provider.avatar}
                alt={provider.businessName}
                className="w-14 h-14 rounded-full object-cover border border-slate-200 dark:border-slate-700 group-hover:scale-105 transition-transform"
                referrerPolicy="no-referrer"
              />
              {provider.isVerified && (
                <div
                  className="absolute -bottom-1 -right-1 bg-emerald-600 text-white rounded-full p-0.5 shadow-xs"
                  title="Verified ServiceHub Professional"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                </div>
              )}
            </Link>

            <div>
              <Link
                to={`/providers/${provider.id}`}
                className="text-base font-bold text-slate-900 dark:text-white hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors line-clamp-1"
              >
                {provider.businessName}
              </Link>

              {/* Unboxed clean metadata (Zero-Pill discipline) */}
              <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mt-0.5 flex-wrap">
                <span className="font-medium text-slate-700 dark:text-slate-300">{provider.ownerName}</span>
                <span aria-hidden="true">·</span>
                <span className="capitalize">{provider.category.replace('-', ' ')}</span>
                {provider.isVerified && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-emerald-700 dark:text-emerald-400 font-semibold flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3" />
                      {t('provider.verified', 'Verified')}
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Favorite Toggle Button */}
          <button
            onClick={() => toggleFavoriteProvider(provider.id)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shrink-0 cursor-pointer"
            aria-label={provider.isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          >
            <Heart
              className={`w-5 h-5 ${
                provider.isFavorite ? 'fill-rose-500 text-rose-500' : 'text-slate-400'
              }`}
            />
          </button>
        </div>

        {/* Rating and Quantitative Metrics */}
        <div className="mt-3 flex items-center gap-3 text-xs text-slate-600 dark:text-slate-400">
          <div className="flex items-center gap-1 text-slate-900 dark:text-white font-semibold">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span className="tabular-nums">{provider.rating.toFixed(1)}</span>
            <span className="text-slate-400 font-normal">({provider.reviewCount})</span>
          </div>
          <span aria-hidden="true">·</span>
          <div className="flex items-center gap-1 text-slate-500">
            <Briefcase className="w-3.5 h-3.5" />
            <span className="tabular-nums">{provider.completedJobs} {t('provider.completed', 'jobs done')}</span>
          </div>
        </div>

        {/* Location & Response */}
        <div className="mt-2.5 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
          <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <span className="truncate">{provider.city} · {provider.serviceAreas[0]}</span>
        </div>

        {/* Bio preview */}
        <p className="mt-2.5 text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
          {provider.bio}
        </p>
      </div>

        {/* Card Footer: Estimated Price & Assessment Notice & Actions */}
        <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">
                Estimated Price
              </span>
              <span className="text-sm font-black text-slate-900 dark:text-white tabular-nums">
                {firstService?.minPrice && firstService?.maxPrice
                  ? `${formatCurrency(firstService.minPrice)} – ${formatCurrency(firstService.maxPrice)}`
                  : `${formatCurrency(provider.startingPrice)} – ${formatCurrency(provider.startingPrice * 2.2)}`}
              </span>
            </div>

            <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 border border-emerald-200/50 dark:border-emerald-800/40">
              Negotiable
            </span>
          </div>

          <div className="text-[10px] text-slate-400 leading-tight">
            Final price determined after on-site assessment
          </div>

          <div className="flex items-center justify-between pt-1 gap-2">
            <Link
              to={`/providers/${provider.id}`}
              className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              {t('provider.viewProfile', 'View Profile')}
            </Link>

            {onRequestBooking && (
              <Button
                size="sm"
                variant="primary"
                onClick={() => onRequestBooking(provider)}
              >
                Request Service
              </Button>
            )}
          </div>
        </div>
      </div>
  );
};
