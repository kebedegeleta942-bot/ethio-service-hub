import React from 'react';
import { Link } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import { useLanguage } from '../../context/LanguageContext';
import { 
  Calendar, 
  ExternalLink, 
  Eye, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  XCircle,
  HelpCircle
} from 'lucide-react';

export const RecentBookingsCard: React.FC = () => {
  const { bookings } = useData();
  const { formatCurrency } = useLanguage();

  // Pick recent bookings
  const recent = bookings.slice(0, 6);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'COMPLETED':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
            <CheckCircle2 className="w-3 h-3" />
            <span>Completed</span>
          </span>
        );
      case 'IN_PROGRESS':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
            <Clock className="w-3 h-3" />
            <span>In Progress</span>
          </span>
        );
      case 'CONFIRMED':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-sky-50 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300 border border-sky-200 dark:border-sky-800">
            <CheckCircle2 className="w-3 h-3" />
            <span>Confirmed</span>
          </span>
        );
      case 'PENDING':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
            <Clock className="w-3 h-3" />
            <span>Pending</span>
          </span>
        );
      case 'CANCELLED':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700">
            <XCircle className="w-3 h-3" />
            <span>Cancelled</span>
          </span>
        );
      case 'REJECTED':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800">
            <AlertCircle className="w-3 h-3" />
            <span>Declined</span>
          </span>
        );
      default:
        return (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
            {status}
          </span>
        );
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xs text-left space-y-4">
      {/* Title & Link */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Calendar className="w-4 h-4 text-emerald-600" />
            <span>Recent Platform Bookings</span>
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Real-time audit log of customer inquiries, dispatches, and completions
          </p>
        </div>
        <Link
          to="/admin/bookings"
          className="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline flex items-center gap-1"
        >
          <span>View All Bookings ({bookings.length})</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Table Container */}
      <div className="overflow-x-auto -mx-6 px-6">
        <table className="table-modern w-full text-xs text-left">
          <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 uppercase tracking-wider font-semibold border-y border-slate-100 dark:border-slate-800">
            <tr>
              <th scope="col" className="py-3 px-3">Booking ID</th>
              <th scope="col" className="py-3 px-3">Customer</th>
              <th scope="col" className="py-3 px-3">Provider</th>
              <th scope="col" className="py-3 px-3">Service</th>
              <th scope="col" className="py-3 px-3">City</th>
              {/* Mandatory: Must be labeled Estimated Price */}
              <th scope="col" className="py-3 px-3">Estimated Price</th>
              <th scope="col" className="py-3 px-3 text-center">Status</th>
              <th scope="col" className="py-3 px-3">Scheduled Date</th>
              <th scope="col" className="py-3 px-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {recent.map(bk => {
              const estValue = bk.estimatedBudget 
                ? `ETB ${bk.estimatedBudget.toLocaleString()}` 
                : (bk.finalPrice ? `ETB ${bk.finalPrice.toLocaleString()}` : 'ETB 600–1,200');

              return (
                <tr key={bk.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors">
                  {/* Booking ID */}
                  <td className="py-3.5 px-3 font-bold text-slate-900 dark:text-white">
                    <span className="font-mono text-[11px] text-emerald-700 dark:text-emerald-400">
                      #{bk.bookingCode}
                    </span>
                  </td>

                  {/* Customer */}
                  <td className="py-3.5 px-3">
                    <div className="font-semibold text-slate-800 dark:text-slate-200">
                      {bk.customerName}
                    </div>
                    <span className="text-[10px] text-slate-400">Verified Client</span>
                  </td>

                  {/* Provider */}
                  <td className="py-3.5 px-3">
                    <div className="font-semibold text-slate-800 dark:text-slate-200">
                      {bk.providerName}
                    </div>
                  </td>

                  {/* Service */}
                  <td className="py-3.5 px-3">
                    <span className="font-medium text-slate-700 dark:text-slate-300">
                      {bk.serviceName}
                    </span>
                  </td>

                  {/* City */}
                  <td className="py-3.5 px-3 text-slate-600 dark:text-slate-400">
                    {bk.city}
                  </td>

                  {/* Estimated Price: Crucial distinction */}
                  <td className="py-3.5 px-3">
                    <div className="font-bold text-slate-900 dark:text-white tabular-nums">
                      Estimated: {estValue}
                    </div>
                    <span className="text-[10px] text-slate-400 block">
                      Direct settle on-site
                    </span>
                  </td>

                  {/* Status Badge */}
                  <td className="py-3.5 px-3 text-center">
                    {getStatusBadge(bk.status)}
                  </td>

                  {/* Date */}
                  <td className="py-3.5 px-3 text-slate-600 dark:text-slate-400">
                    <div>{bk.scheduledDate}</div>
                    <span className="text-[10px] text-slate-400">{bk.scheduledTime}</span>
                  </td>

                  {/* Action */}
                  <td className="py-3.5 px-3 text-right">
                    <Link
                      to="/admin/bookings"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-emerald-50 hover:text-emerald-700 dark:hover:bg-emerald-950/60 dark:hover:text-emerald-300 transition-colors"
                    >
                      <Eye className="w-3 h-3" />
                      <span>Audit</span>
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
