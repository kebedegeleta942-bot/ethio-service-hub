import React from 'react';
import { Link } from 'react-router-dom';
import { Provider } from '../../types';
import { useData } from '../../context/DataContext';
import { useLanguage } from '../../context/LanguageContext';
import { Star, ShieldCheck, Heart, MapPin, Briefcase, Clock } from 'lucide-react';
import { Button } from '../common/Button';

interface ProviderCardProps {
  provider: Provider;
  onRequestBooking?: (provider: Provider) => void;
}

export const ProviderCard: React.FC<ProviderCardProps> = ({ provider, onRequestBooking }) => {
  const { toggleFavoriteProvider } = useData();
  const { formatCurrency, t } = useLanguage();
  const firstService = provider.services?.[0];
  const coverImage = provider.portfolio?.[0]?.imageUrl;

  return (
    <article className="group relative card-lift bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/50 rounded-2xl overflow-hidden flex flex-col justify-between text-left">
      {/* Cover strip: first portfolio photo, or a branded pattern fallback */}
      <div className="relative h-20 bg-linear-to-br from-emerald-800 to-emerald-950 overflow-hidden">
        {coverImage ? (
          <img
            src={coverImage}
            alt=""
            loading="lazy"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-500"
            referrerPolicy="no-referrer"
          />
        ) : (
          <div className="absolute inset-0 pattern-tilet" aria-hidden="true" />
        )}
        <div className="absolute inset-0 bg-linear-to-t from-slate-950/50 to-transparent" aria-hidden="true" />

        {/* Favorite Toggle Button */}
        <button
          onClick={() => toggleFavoriteProvider(provider.id)}
          className="absolute top-2.5 right-2.5 p-2 rounded-full bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm shadow-sm text-slate-500 hover:text-rose-500 hover:scale-110 transition-all cursor-pointer"
          aria-label={provider.isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          aria-pressed={!!provider.isFavorite}
        >
          <Heart className={`w-4 h-4 ${provider.isFavorite ? 'fill-rose-500 text-rose-500' : ''}`} />
        </button>

        {provider.responseTime && (
          <span className="absolute bottom-2 left-3 inline-flex items-center gap-1 text-[11px] font-semibold text-white/95">
            <span className="relative flex w-2 h-2">
              <span className="absolute inline-flex w-full h-full rounded-full bg-emerald-400 opacity-70 animate-ping" />
              <span className="relative inline-flex w-2 h-2 rounded-full bg-emerald-400" />
            </span>
            Replies {provider.responseTime.toLowerCase()}
          </span>
        )}
      </div>

      <div className="px-5 pb-5 -mt-7 relative flex-1 flex flex-col">
        <div className="flex items-end gap-3">
          <Link to={`/providers/${provider.id}`} className="relative shrink-0" aria-label={`View ${provider.businessName}`}>
            <img
              src={provider.avatar}
              alt={provider.businessName}
              loading="lazy"
            decoding="async"
              className="w-16 h-16 rounded-2xl object-cover border-4 border-white dark:border-slate-900 shadow-md"
              referrerPolicy="no-referrer"
            />
            {provider.isVerified && (
              <div
                className="absolute -bottom-1 -right-1 bg-emerald-600 text-white rounded-full p-0.5 ring-2 ring-white dark:ring-slate-900"
                title="Verified ServiceHub Professional"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
              </div>
            )}
          </Link>

          <div className="min-w-0 pb-1">
            <div className="flex items-center gap-1 text-sm font-bold text-slate-900 dark:text-white">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span className="tabular-nums">{provider.rating.toFixed(1)}</span>
              <span className="text-xs font-medium text-slate-400 tabular-nums">({provider.reviewCount})</span>
            </div>
          </div>
        </div>

        <div className="mt-3 min-w-0">
          <Link
            to={`/providers/${provider.id}`}
            className="block text-base font-bold text-slate-900 dark:text-white hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors truncate"
          >
            {provider.businessName}
          </Link>
          <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mt-0.5 flex-wrap">
            <span className="font-medium text-slate-700 dark:text-slate-300">{provider.ownerName}</span>
            <span aria-hidden="true">·</span>
            <span className="capitalize">{provider.category.replace('-', ' ')}</span>
            {provider.isVerified && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-emerald-700 dark:text-emerald-400 font-semibold">
                  {t('provider.verified', 'Verified')}
                </span>
              </>
            )}
          </div>
        </div>

        <div className="mt-3 flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400 flex-wrap">
          <span className="inline-flex items-center gap-1 min-w-0">
            <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="truncate">{provider.city} · {provider.serviceAreas[0]}</span>
          </span>
          <span className="inline-flex items-center gap-1">
            <Briefcase className="w-3.5 h-3.5 text-slate-400" />
            <span className="tabular-nums">{provider.completedJobs} {t('provider.completed', 'jobs done')}</span>
          </span>
        </div>

        <p className="mt-3 text-[13px] text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
          {provider.bio}
        </p>

        {/* Footer: price + actions */}
        <div className="mt-auto pt-4">
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
            <div className="flex items-end justify-between gap-2">
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">
                  Estimated Price
                </span>
                <span className="text-sm font-extrabold text-slate-900 dark:text-white tabular-nums">
                  {firstService?.minPrice && firstService?.maxPrice
                    ? `${formatCurrency(firstService.minPrice)} – ${formatCurrency(firstService.maxPrice)}`
                    : `${formatCurrency(provider.startingPrice)} – ${formatCurrency(provider.startingPrice * 2.2)}`}
                </span>
              </div>
              <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-md bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border border-amber-200/70 dark:border-amber-800/40">
                <Clock className="w-3 h-3" />
                Negotiable
              </span>
            </div>
            <p className="mt-1 text-[11px] text-slate-400 leading-tight">
              Final price determined after on-site assessment
            </p>

            <div className="flex items-center gap-2 pt-3">
              <Link
                to={`/providers/${provider.id}`}
                className="flex-1 text-center text-xs font-semibold h-8 inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                {t('provider.viewProfile', 'View Profile')}
              </Link>

              {onRequestBooking && (
                <Button
                  size="sm"
                  variant="primary"
                  className="flex-1"
                  onClick={() => onRequestBooking(provider)}
                >
                  Request Service
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};
