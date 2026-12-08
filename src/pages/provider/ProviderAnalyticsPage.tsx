import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { useLanguage } from '../../context/LanguageContext';
import { BarChart3, TrendingUp, Users, CheckCircle2, Clock } from 'lucide-react';

export const ProviderAnalyticsPage: React.FC = () => {
  const { user } = useAuth();
  const { providers } = useData();
  const { formatCurrency } = useLanguage();

  const currentProvider = providers.find(p => p.userId === user?.id) || providers[0];

  // Monthly bookings chart data
  const monthlyData = [
    { month: 'Apr', bookings: 14, revenue: 11200 },
    { month: 'May', bookings: 22, revenue: 18500 },
    { month: 'Jun', bookings: 28, revenue: 23400 },
    { month: 'Jul', bookings: 35, revenue: 31000 },
    { month: 'Aug', bookings: 42, revenue: 38200 },
    { month: 'Sep', bookings: 53, revenue: 47800 }
  ];

  const maxRevenue = Math.max(...monthlyData.map(d => d.revenue));

  // Service popularity breakdown
  const popularServices = [
    { name: 'Electrical Fault Diagnostics', share: 44, jobs: 86 },
    { name: 'Full Home Electrical Wiring', share: 32, jobs: 62 },
    { name: 'Solar Hybrid Backup Setup', share: 24, jobs: 46 }
  ];

  return (
    <div className="space-y-8 text-left max-w-5xl">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Performance Analytics & Growth
        </h1>
        <p className="text-xs sm:text-sm text-slate-500">
          Booking trends, customer demand patterns, and conversion metrics in Adama.
        </p>
      </div>

      {/* KPI Highlights */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-1">
          <span className="text-xs font-semibold text-slate-500">Job Completion Rate</span>
          <p className="text-2xl font-black text-slate-900 dark:text-white tabular-nums">98.4%</p>
          <span className="text-[10px] text-emerald-600 font-semibold">194 completed out of 197</span>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-1">
          <span className="text-xs font-semibold text-slate-500">Average Response Time</span>
          <p className="text-2xl font-black text-slate-900 dark:text-white tabular-nums">14 min</p>
          <span className="text-[10px] text-emerald-600 font-semibold">Top 5% fastest in Adama</span>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-1">
          <span className="text-xs font-semibold text-slate-500">Repeat Customer Rate</span>
          <p className="text-2xl font-black text-slate-900 dark:text-white tabular-nums">38%</p>
          <span className="text-[10px] text-slate-400">Homeowners rebooking</span>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-1">
          <span className="text-xs font-semibold text-slate-500">Average Job Value</span>
          <p className="text-2xl font-black text-slate-900 dark:text-white tabular-nums">ETB 1,250</p>
          <span className="text-[10px] text-emerald-600 font-semibold">+12% vs last quarter</span>
        </div>
      </div>

      {/* Monthly Revenue & Bookings Bar Chart */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Revenue Growth Over Time (ETB)
            </h2>
            <p className="text-xs text-slate-400">Monthly gross earnings in Adama marketplace</p>
          </div>
          <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
            Last 6 Months
          </span>
        </div>

        <div className="h-64 flex items-end justify-between gap-3 sm:gap-6 pt-8 pb-2 border-b border-slate-100 dark:border-slate-800">
          {monthlyData.map(item => {
            const heightPercent = Math.round((item.revenue / maxRevenue) * 100);
            return (
              <div key={item.month} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity text-[10px] font-bold text-slate-700 dark:text-slate-200 tabular-nums">
                  ETB {item.revenue / 1000}k
                </div>
                <div
                  className="w-full bg-emerald-600 dark:bg-emerald-500 hover:bg-emerald-700 rounded-t-lg transition-all"
                  style={{ height: `${heightPercent}%` }}
                />
                <span className="text-xs font-semibold text-slate-500">{item.month}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Popular Services Demand */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4">
        <h3 className="text-base font-bold text-slate-900 dark:text-white">
          Most Requested Services by Volume
        </h3>

        <div className="space-y-4">
          {popularServices.map(srv => (
            <div key={srv.name} className="space-y-1.5 text-xs">
              <div className="flex justify-between font-semibold">
                <span className="text-slate-800 dark:text-slate-200">{srv.name}</span>
                <span className="text-slate-500 tabular-nums">{srv.jobs} bookings ({srv.share}%)</span>
              </div>
              <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-emerald-600 rounded-full"
                  style={{ width: `${srv.share}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
