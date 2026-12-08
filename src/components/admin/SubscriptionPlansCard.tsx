import React from 'react';
import { CreditCard, Check, Sparkles, TrendingUp, Users, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const SubscriptionPlansCard: React.FC = () => {
  const plans = [
    {
      name: 'Free Starter',
      badge: 'Basic Trades',
      price: 'ETB 0 / mo',
      providersCount: 1840,
      share: 64.7,
      mrr: 'ETB 0',
      features: ['Up to 5 job responses / mo', 'Standard listing in search', 'Basic profile verification'],
      color: 'border-slate-200 dark:border-slate-800'
    },
    {
      name: 'Pro Verified',
      badge: 'Most Popular',
      price: 'ETB 450 / mo',
      providersCount: 780,
      share: 27.5,
      mrr: 'ETB 351,000',
      features: ['Unlimited client bookings', 'Green verified shield badge', 'Priority search placement', 'Direct SMS alerts'],
      color: 'border-emerald-500/80 bg-emerald-50/20 dark:bg-emerald-950/20 ring-1 ring-emerald-500/30'
    },
    {
      name: 'Business Enterprise',
      badge: 'Registered LLCs',
      price: 'ETB 1,200 / mo',
      providersCount: 221,
      share: 7.8,
      mrr: 'ETB 265,200',
      features: ['Multi-technician dispatch', 'TIN & corporate badge', 'Top banner listing', 'Dedicated account manager'],
      color: 'border-amber-400/80 bg-amber-50/20 dark:bg-amber-950/20 ring-1 ring-amber-400/30'
    }
  ];

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xs text-left space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-base font-bold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-emerald-600" />
              <span>Provider Monetization Plans</span>
            </h2>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
              35.3% Conversion Rate
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            SaaS recurring subscription metrics for professional trade tiers
          </p>
        </div>

        {/* Global MRR Summary */}
        <div className="text-right">
          <span className="text-[10px] uppercase font-bold text-slate-400 block">Total MRR</span>
          <span className="text-lg font-black text-slate-900 dark:text-white tabular-nums">
            ETB 616,200
          </span>
        </div>
      </div>

      {/* Plan Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {plans.map(plan => (
          <div
            key={plan.name}
            className={`p-4 rounded-xl border ${plan.color} flex flex-col justify-between space-y-4`}
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm text-slate-900 dark:text-white">
                  {plan.name}
                </span>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                  {plan.badge}
                </span>
              </div>

              <div className="mt-2">
                <div className="text-base font-black text-slate-900 dark:text-white tabular-nums">
                  {plan.price}
                </div>
                <div className="text-xs text-slate-500 mt-1 flex items-center justify-between">
                  <span>{plan.providersCount} providers</span>
                  <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                    MRR: {plan.mrr}
                  </span>
                </div>
              </div>

              {/* Feature bullets */}
              <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 space-y-1.5">
                {plan.features.map(f => (
                  <div key={f} className="flex items-center gap-1.5 text-[11px] text-slate-600 dark:text-slate-300">
                    <Check className="w-3 h-3 text-emerald-600 shrink-0" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                <div
                  className="bg-emerald-600 h-full rounded-full"
                  style={{ width: `${plan.share}%` }}
                />
              </div>
              <span className="text-[10px] text-slate-400 mt-1 block text-right">
                {plan.share}% of network
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
