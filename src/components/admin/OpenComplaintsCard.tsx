import React from 'react';
import { Link } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import { AlertTriangle, ArrowRight, ShieldAlert, CheckCircle2, Clock } from 'lucide-react';

export const OpenComplaintsCard: React.FC = () => {
  const { complaints } = useData();

  // Active disputes
  const activeComplaints = complaints.slice(0, 4);

  const getPriorityBadge = (priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT') => {
    switch (priority) {
      case 'URGENT':
        return (
          <span className="px-2 py-0.5 rounded-md text-[10px] font-extrabold bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800">
            Urgent
          </span>
        );
      case 'HIGH':
        return (
          <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
            High
          </span>
        );
      case 'MEDIUM':
        return (
          <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
            Medium
          </span>
        );
      default:
        return (
          <span className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
            Low
          </span>
        );
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xs text-left space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-500" />
            <span>Open Customer Disputes</span>
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Active service disputes requiring administrative arbitration
          </p>
        </div>
        <Link
          to="/admin/complaints"
          className="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline flex items-center gap-1"
        >
          <span>Dispute Center ({complaints.length})</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
        {activeComplaints.map(c => {
          // Compute mock priority if not present
          const priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT' =
            c.status === 'UNDER_REVIEW' ? 'HIGH' : (c.reason?.toLowerCase().includes('price') ? 'MEDIUM' : 'URGENT');

          return (
            <div key={c.id} className="py-3 space-y-1.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-slate-900 dark:text-white">
                    #{c.bookingCode || c.id}
                  </span>
                  {getPriorityBadge(priority)}
                  <span className="text-[10px] px-1.5 py-0.2 rounded font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                    {c.status}
                  </span>
                </div>
                <span className="text-[10px] text-slate-400">
                  {new Date(c.createdAt).toLocaleDateString()}
                </span>
              </div>

              <div className="flex items-center justify-between gap-4">
                <p className="text-slate-700 dark:text-slate-300 text-xs line-clamp-1">
                  <strong className="text-slate-900 dark:text-white">{c.customerName}:</strong> {c.reason}
                </p>
                <Link
                  to="/admin/complaints"
                  className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 hover:underline shrink-0"
                >
                  Mediate →
                </Link>
              </div>

              <div className="text-[10px] text-slate-400 flex items-center gap-2">
                <span>Technician: {c.providerName}</span>
                <span>·</span>
                <span>Category: Home Services</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
