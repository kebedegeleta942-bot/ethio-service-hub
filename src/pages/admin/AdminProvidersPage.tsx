import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { useLanguage } from '../../context/LanguageContext';
import { ShieldCheck, Star, MapPin, Search } from 'lucide-react';

export const AdminProvidersPage: React.FC = () => {
  const { providers } = useData();
  const { formatCurrency } = useLanguage();
  const [search, setSearch] = useState('');

  const filtered = providers.filter(p =>
    p.businessName.toLowerCase().includes(search.toLowerCase()) ||
    p.ownerName.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 text-left">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Service Providers Directory
        </h1>
        <p className="text-xs sm:text-sm text-slate-500">
          Supervise active craftsmen, technicians, and trade businesses.
        </p>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4">
        <div className="w-full sm:w-80 flex items-center gap-2 px-3 py-2 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
          <Search className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search provider by name or trade..."
            className="w-full text-xs bg-transparent focus:outline-none text-slate-900 dark:text-white"
          />
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="table-modern w-full text-xs text-left">
            <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 uppercase tracking-wider font-semibold">
              <tr>
                <th scope="col" className="py-3 px-4">Provider / Owner</th>
                <th scope="col" className="py-3 px-4">Category</th>
                <th scope="col" className="py-3 px-4">Rating</th>
                <th scope="col" className="py-3 px-4">Completed Jobs</th>
                <th scope="col" className="py-3 px-4">Estimated Starting Price</th>
                <th scope="col" className="py-3 px-4 text-center">Verified</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filtered.map(p => (
                <tr key={p.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={p.avatar}
                        alt={p.businessName}
                        className="w-9 h-9 rounded-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div>
                        <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                          <span>{p.businessName}</span>
                          {p.isVerified && <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />}
                        </div>
                        <span className="text-slate-400">{p.ownerName} · {p.city}</span>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 capitalize text-slate-700 dark:text-slate-300">
                    {p.category.replace('-', ' ')}
                  </td>
                  <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-white tabular-nums">
                    {p.rating.toFixed(1)} ★ ({p.reviewCount})
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-slate-700 dark:text-slate-300 tabular-nums">
                    {p.completedJobs} jobs
                  </td>
                  <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-white tabular-nums">
                    <div>Starting from {formatCurrency(p.startingPrice)}</div>
                    <span className="text-[10px] font-normal text-slate-400">Direct on-site settle</span>
                  </td>
                  <td className="py-3.5 px-4 text-center">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      p.isVerified
                        ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-400'
                    }`}>
                      {p.isVerified ? 'VERIFIED' : 'PENDING'}
                    </span>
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
