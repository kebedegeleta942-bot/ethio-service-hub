import React from 'react';
import { useData } from '../../context/DataContext';
import { Building2, ShieldCheck, FileText, CheckCircle2 } from 'lucide-react';

export const AdminBusinessesPage: React.FC = () => {
  const { providers } = useData();
  const corporateEntities = providers.filter(p => p.businessType === 'registered_company');

  return (
    <div className="space-y-6 text-left">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Commercial Businesses & Enterprises
        </h1>
        <p className="text-xs sm:text-sm text-slate-500">
          Supervise registered workshops, agencies, and repair centers operating in Adama with formal licenses.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {corporateEntities.map(biz => (
          <div
            key={biz.id}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-xs space-y-3"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                    <span>{biz.businessName}</span>
                    {biz.isVerified && <ShieldCheck className="w-4 h-4 text-emerald-600" />}
                  </h3>
                  <span className="text-xs text-slate-400 capitalize">{biz.category.replace('-', ' ')}</span>
                </div>
              </div>

              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                Registered LLC
              </span>
            </div>

            <div className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl space-y-1 text-xs text-slate-600 dark:text-slate-400">
              <div>Representative: <strong className="text-slate-900 dark:text-white">{biz.ownerName}</strong></div>
              <div>Address: {biz.address}</div>
              <div>Operating City: {biz.city}</div>
              <div>Direct Phone: {biz.phone}</div>
            </div>

            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
              <span className="text-slate-500">{biz.completedJobs} completed jobs</span>
              <span className="text-emerald-700 dark:text-emerald-400 font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Commercial Standing Verified
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
