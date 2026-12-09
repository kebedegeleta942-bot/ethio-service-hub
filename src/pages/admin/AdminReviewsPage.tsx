import React from 'react';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { RatingStars } from '../../components/common/RatingStars';
import { EyeOff, Eye } from 'lucide-react';

export const AdminReviewsPage: React.FC = () => {
  const { reviews, toggleReviewVisibility } = useData();
  const { addToast } = useToast();

  const handleToggle = (id: string, currentStatus?: string) => {
    toggleReviewVisibility(id);
    const isNowHidden = currentStatus !== 'hidden';
    addToast(isNowHidden ? 'Review hidden from public view.' : 'Review restored to public profile.', 'info');
  };

  return (
    <div className="space-y-6 text-left">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Review Moderation
        </h1>
        <p className="text-xs sm:text-sm text-slate-500">
          Monitor customer feedback, identify abusive comments, and maintain community trust.
        </p>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="table-modern w-full text-xs text-left">
            <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 uppercase tracking-wider font-semibold">
              <tr>
                <th scope="col" className="py-3 px-4">Customer</th>
                <th scope="col" className="py-3 px-4">Provider</th>
                <th scope="col" className="py-3 px-4">Rating</th>
                <th scope="col" className="py-3 px-4">Comment</th>
                <th scope="col" className="py-3 px-4">Date</th>
                <th scope="col" className="py-3 px-4 text-center">Status</th>
                <th scope="col" className="py-3 px-4 text-right">Moderation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {reviews.map(rev => (
                <tr key={rev.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                  <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-white">
                    {rev.customerName}
                  </td>
                  <td className="py-3.5 px-4 text-slate-700 dark:text-slate-300">
                    <span className="font-semibold">{rev.serviceName}</span>
                  </td>
                  <td className="py-3.5 px-4">
                    <RatingStars rating={rev.rating} size="sm" showScore={true} />
                  </td>
                  <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300 max-w-xs">
                    <p className="line-clamp-2">"{rev.comment}"</p>
                  </td>
                  <td className="py-3.5 px-4 text-slate-400">
                    {new Date(rev.createdAt).toLocaleDateString()}
                  </td>
                  <td className="py-3.5 px-4 text-center">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      rev.status === 'hidden'
                        ? 'bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-400'
                        : 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400'
                    }`}>
                      {rev.status === 'hidden' ? 'HIDDEN' : 'PUBLISHED'}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button
                      onClick={() => handleToggle(rev.id, rev.status)}
                      className={`text-xs font-semibold px-2.5 py-1 rounded-lg transition-colors cursor-pointer flex items-center gap-1 ml-auto ${
                        rev.status === 'hidden'
                          ? 'text-emerald-700 hover:bg-emerald-50 dark:hover:bg-emerald-950/30'
                          : 'text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30'
                      }`}
                    >
                      {rev.status === 'hidden' ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                      <span>{rev.status === 'hidden' ? 'Restore' : 'Hide'}</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
