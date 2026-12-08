import React from 'react';
import { Link } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import { ShieldCheck, ArrowRight, UserPlus, MapPin, CheckCircle, Clock } from 'lucide-react';

export const RecentProvidersCard: React.FC = () => {
  const { providers, verifications } = useData();

  const pendingVerifsCount = verifications.filter(v => v.status === 'PENDING').length;

  // Recent 4 providers
  const recentProviders = providers.slice(0, 4);

  return (
    <div className="space-y-6">
      {/* SECTION 19: PENDING VERIFICATION SPOTLIGHT BANNER */}
      <div className="bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-300 dark:border-amber-800/80 rounded-2xl p-5 shadow-xs text-left flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-700 dark:text-amber-400 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-6 h-6 text-amber-600 dark:text-amber-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Provider Verification Queue
              </h3>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-500 text-white">
                {pendingVerifsCount} Pending Review
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 max-w-xl">
              {pendingVerifsCount} electricians, plumbers, and mechanics are waiting for business license, Kebele ID, and trade certificate verification.
            </p>
          </div>
        </div>

        <Link
          to="/admin/verifications"
          className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold rounded-xl shadow-xs transition-colors shrink-0"
        >
          <span>Review Providers</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* SECTION 20: RECENTLY REGISTERED PROVIDERS */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xs text-left space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <UserPlus className="w-4 h-4 text-emerald-600" />
              <span>Recently Registered Providers</span>
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Newly joined technicians and independent service businesses
            </p>
          </div>
          <Link
            to="/admin/providers"
            className="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline flex items-center gap-1"
          >
            <span>All Providers ({providers.length})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {recentProviders.map(p => (
            <div key={p.id} className="py-3 flex items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-3">
                <img
                  src={p.avatar}
                  alt={p.businessName}
                  className="w-10 h-10 rounded-full object-cover border border-slate-200 dark:border-slate-700 shrink-0"
                />
                <div>
                  <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                    <span>{p.businessName || p.ownerName}</span>
                    {p.isVerified ? (
                      <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-1.5 py-0.2 rounded border border-emerald-200 dark:border-emerald-800 flex items-center gap-0.5">
                        <CheckCircle className="w-2.5 h-2.5" />
                        Verified
                      </span>
                    ) : (
                      <span className="text-[10px] font-bold text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/60 px-1.5 py-0.2 rounded border border-amber-200 dark:border-amber-800 flex items-center gap-0.5">
                        <Clock className="w-2.5 h-2.5" />
                        Pending
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] text-slate-500 flex items-center gap-2 mt-0.5">
                    <span>{p.category}</span>
                    <span>·</span>
                    <span className="flex items-center gap-0.5">
                      <MapPin className="w-3 h-3 text-slate-400" />
                      {p.city}
                    </span>
                    <span>·</span>
                    <span className="text-slate-400">Joined today</span>
                  </div>
                </div>
              </div>

              <Link
                to="/admin/providers"
                className="px-3 py-1 bg-slate-100 dark:bg-slate-800 hover:bg-emerald-600 hover:text-white text-slate-700 dark:text-slate-200 text-xs font-semibold rounded-lg transition-colors shrink-0"
              >
                Inspect
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
