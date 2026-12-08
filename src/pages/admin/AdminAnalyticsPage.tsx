import React from 'react';
import { TrendingUp, Users, MapPin, Calendar, Layers, ShieldCheck, Zap } from 'lucide-react';
import { PlatformRevenueSection } from '../../components/admin/PlatformRevenueSection';
import { SubscriptionPlansCard } from '../../components/admin/SubscriptionPlansCard';

export const AdminAnalyticsPage: React.FC = () => {
  const cityDistribution = [
    { city: 'Adama (HQ Hub)', share: 64, bookings: 780 },
    { city: 'Addis Ababa', share: 18, bookings: 220 },
    { city: 'Bishoftu', share: 10, bookings: 120 },
    { city: 'Hawassa', share: 5, bookings: 60 },
    { city: 'Jimma / Other', share: 3, bookings: 40 }
  ];

  return (
    <div className="space-y-8 text-left max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
          Platform-Wide Operations & Analytics
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
          Cross-city metrics, customer conversion velocity, and provider supply distribution across Ethiopia.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-xs space-y-1">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Active Service Cities</span>
          <p className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tabular-nums">8</p>
          <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold">Led by Adama Central Hub</span>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-xs space-y-1">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Avg Dispatch Turnaround</span>
          <p className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tabular-nums">4.2 hrs</p>
          <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold">Rapid localized response</span>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-xs space-y-1">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Gross Platform Velocity</span>
          <p className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tabular-nums">+24%</p>
          <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold">Quarter-over-quarter expansion</span>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-xs space-y-1">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Provider Retention Rate</span>
          <p className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tabular-nums">94%</p>
          <span className="text-[11px] text-slate-400">90-day active technicians</span>
        </div>
      </div>

      {/* Revenue Section */}
      <PlatformRevenueSection />

      {/* Subscription Plans Section */}
      <SubscriptionPlansCard />

      {/* City Distribution */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Geographic Service Volume by City
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">Where requests are originating across the Ethiopian network</p>
        </div>

        <div className="space-y-4">
          {cityDistribution.map(item => (
            <div key={item.city} className="space-y-1.5 text-xs">
              <div className="flex justify-between font-semibold">
                <span className="text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  {item.city}
                </span>
                <span className="text-slate-500 tabular-nums">{item.bookings} jobs ({item.share}%)</span>
              </div>
              <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-emerald-600 rounded-full transition-all duration-500"
                  style={{ width: `${item.share}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
