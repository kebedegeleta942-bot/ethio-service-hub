import React from 'react';
import { MapPin, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface CityData {
  city: string;
  badge?: string;
  bookings: number;
  providers: number;
  customers: number;
  activityPercentage: number;
}

export const CityPerformanceCard: React.FC = () => {
  const cities: CityData[] = [
    { city: 'Adama', badge: 'HQ Operations Hub', bookings: 4620, providers: 1420, customers: 5890, activityPercentage: 100 },
    { city: 'Addis Ababa', badge: 'Expansion Node', bookings: 1840, providers: 640, customers: 2450, activityPercentage: 62 },
    { city: 'Bishoftu', bookings: 890, providers: 310, customers: 1120, activityPercentage: 35 },
    { city: 'Hawassa', bookings: 490, providers: 210, customers: 670, activityPercentage: 22 },
    { city: 'Jimma', bookings: 340, providers: 160, customers: 480, activityPercentage: 16 },
    { city: 'Dire Dawa', bookings: 212, providers: 101, customers: 310, activityPercentage: 11 },
  ];

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xs text-left space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <MapPin className="w-4 h-4 text-emerald-600" />
            <span>Service Activity by City</span>
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Real-time platform activity metrics across regional service hubs
          </p>
        </div>
        <Link
          to="/admin/analytics"
          className="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline flex items-center gap-1"
        >
          <span>Geography</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="space-y-3.5">
        {cities.map((item, idx) => (
          <div
            key={item.city}
            className="p-3 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 space-y-2 text-xs"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-md bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-bold text-[10px] flex items-center justify-center">
                  #{idx + 1}
                </span>
                <span className="font-bold text-slate-900 dark:text-white">
                  {item.city}
                </span>
                {item.badge && (
                  <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                    {item.badge}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-3 sm:gap-4 text-[11px] text-slate-600 dark:text-slate-300">
                <div>
                  <span className="text-slate-400 mr-1">Bookings:</span>
                  <span className="font-bold text-slate-900 dark:text-white tabular-nums">
                    {item.bookings.toLocaleString()}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 mr-1">Pros:</span>
                  <span className="font-bold text-slate-900 dark:text-white tabular-nums">
                    {item.providers.toLocaleString()}
                  </span>
                </div>
                <div className="hidden sm:block">
                  <span className="text-slate-400 mr-1">Clients:</span>
                  <span className="font-bold text-slate-900 dark:text-white tabular-nums">
                    {item.customers.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            {/* Activity bar */}
            <div className="h-1.5 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-600 rounded-full"
                style={{ width: `${item.activityPercentage}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
