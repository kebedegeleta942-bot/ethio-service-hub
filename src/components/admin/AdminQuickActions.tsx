import React from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  AlertTriangle,
  Calendar,
  Layers,
  Wrench,
  CreditCard,
  Download,
  PlusCircle,
  FileSpreadsheet
} from 'lucide-react';
import { useToast } from '../../context/ToastContext';

export const AdminQuickActions: React.FC = () => {
  const { addToast } = useToast();

  const handleExport = () => {
    addToast('Generating encrypted CSV operational ledger report...', 'info');
    setTimeout(() => {
      addToast('Operations report exported successfully (ETHIO_SERVICEHUB_OCT2026.csv)', 'success');
    }, 1200);
  };

  const actions = [
    { label: 'Verify Providers', path: '/admin/verifications', icon: ShieldCheck, badge: '84 queue', color: 'text-amber-600 bg-amber-50 dark:bg-amber-950/40' },
    { label: 'Resolve Complaints', path: '/admin/complaints', icon: AlertTriangle, badge: '3 active', color: 'text-rose-600 bg-rose-50 dark:bg-rose-950/40' },
    { label: 'Audit Bookings', path: '/admin/bookings', icon: Calendar, badge: '8,392', color: 'text-blue-600 bg-blue-50 dark:bg-blue-950/40' },
    { label: 'Add Category', path: '/admin/categories', icon: Layers, color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40' },
    { label: 'Manage Services', path: '/admin/services', icon: Wrench, color: 'text-indigo-600 bg-indigo-50 dark:bg-indigo-950/40' },
    { label: 'Review Pro Plans', path: '/admin/analytics', icon: CreditCard, color: 'text-purple-600 bg-purple-50 dark:bg-purple-950/40' }
  ];

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-xs text-left space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
          Executive Quick Actions
        </h3>
        <button
          type="button"
          onClick={handleExport}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-emerald-400 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors cursor-pointer"
        >
          <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
          <span>Export Ledger CSV</span>
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
        {actions.map(act => {
          const Icon = act.icon;
          return (
            <Link
              key={act.label}
              to={act.path}
              className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-emerald-500/50 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-all flex flex-col justify-between group"
            >
              <div className="flex items-center justify-between mb-2">
                <div className={`w-7 h-7 rounded-lg ${act.color} flex items-center justify-center shrink-0`}>
                  <Icon className="w-4 h-4" />
                </div>
                {act.badge && (
                  <span className="text-[9px] font-extrabold px-1.5 py-0.2 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 group-hover:bg-emerald-50 group-hover:text-emerald-700">
                    {act.badge}
                  </span>
                )}
              </div>
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors truncate">
                {act.label}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
};
