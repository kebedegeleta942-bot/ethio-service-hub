import React from 'react';
import { Link } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import { Star, ArrowRight, Check, Eye } from 'lucide-react';

export const RecentReviewsCard: React.FC = () => {
  const { reviews, providers } = useData();

  const recentReviews = reviews.slice(0, 4);

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xs text-left space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
            <span>Recent Customer Reviews</span>
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Post-service customer feedback & quality ratings
          </p>
        </div>
        <Link
          to="/admin/reviews"
          className="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline flex items-center gap-1"
        >
          <span>All Reviews ({reviews.length})</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
        {recentReviews.map(r => {
          const provider = providers.find(p => p.id === r.providerId);
          const pName = provider?.businessName || provider?.ownerName || 'Verified Provider';

          return (
            <div key={r.id} className="py-3 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-900 dark:text-white">
                    {r.customerName}
                  </span>
                  <span className="text-slate-400">reviewed</span>
                  <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                    {pName}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3 h-3 ${
                        i < r.rating
                          ? 'text-amber-400 fill-amber-400'
                          : 'text-slate-200 dark:text-slate-700'
                      }`}
                    />
                  ))}
                  <span className="font-bold text-slate-900 dark:text-white ml-1">
                    {r.rating}.0
                  </span>
                </div>
              </div>

              <p className="text-slate-600 dark:text-slate-300 italic text-[11px] line-clamp-2">
                "{r.comment}"
              </p>

              <div className="flex items-center justify-between pt-0.5">
                <span className="text-[10px] text-slate-400">
                  {new Date(r.createdAt).toLocaleDateString()} · Booking #{r.bookingId || r.id}
                </span>

                <div className="flex items-center gap-2">
                  <span className="text-[10px] px-1.5 py-0.2 rounded font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 flex items-center gap-1">
                    <Check className="w-2.5 h-2.5" />
                    Published
                  </span>
                  <Link
                    to="/admin/reviews"
                    className="text-[11px] text-slate-500 hover:text-slate-900 dark:hover:text-white"
                  >
                    Moderate
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
