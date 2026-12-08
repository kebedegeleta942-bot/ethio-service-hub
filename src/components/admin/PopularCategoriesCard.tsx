import React from 'react';
import { Layers, ArrowUpRight, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

interface CategoryMetric {
  name: string;
  requests: number;
  share: number;
  trend: string;
  isPositive: boolean;
  color: string;
}

export const PopularCategoriesCard: React.FC = () => {
  const categories: CategoryMetric[] = [
    { name: 'Electrical & Power Systems', requests: 2410, share: 28.7, trend: '+14.2%', isPositive: true, color: 'bg-emerald-600' },
    { name: 'Plumbing & Water Works', requests: 1890, share: 22.5, trend: '+9.4%', isPositive: true, color: 'bg-blue-600' },
    { name: 'Automotive Mechanics', requests: 1420, share: 16.9, trend: '+12.1%', isPositive: true, color: 'bg-amber-500' },
    { name: 'Home & Commercial Cleaning', requests: 1150, share: 13.7, trend: '+6.8%', isPositive: true, color: 'bg-teal-500' },
    { name: 'Computer & IT Hardware', requests: 880, share: 10.5, trend: '+18.5%', isPositive: true, color: 'bg-indigo-500' },
    { name: 'Construction & Finishing', requests: 642, share: 7.7, trend: '+4.2%', isPositive: true, color: 'bg-slate-500' },
  ];

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xs text-left space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Layers className="w-4 h-4 text-emerald-600" />
            <span>Popular Service Categories</span>
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Demand distribution across all published service categories
          </p>
        </div>
        <Link
          to="/admin/categories"
          className="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline flex items-center gap-1"
        >
          <span>Taxonomy</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="space-y-4">
        {categories.map(cat => (
          <div key={cat.name} className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2 font-semibold text-slate-800 dark:text-slate-200">
                <span>{cat.name}</span>
                <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                  {cat.trend}
                </span>
              </div>
              <div className="text-slate-500 tabular-nums text-right">
                <span className="font-bold text-slate-900 dark:text-white">
                  {cat.requests.toLocaleString()}
                </span>
                <span className="text-[11px] text-slate-400 ml-1">({cat.share}%)</span>
              </div>
            </div>

            {/* Horizontal progress bar */}
            <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <div
                className={`h-full rounded-full ${cat.color} transition-all duration-500`}
                style={{ width: `${cat.share * 2.5}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
