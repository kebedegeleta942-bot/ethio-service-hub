import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { useLanguage } from '../../context/LanguageContext';
import { useToast } from '../../context/ToastContext';
import { Button } from '../../components/common/Button';
import { EmptyState } from '../../components/common/EmptyState';
import { getStatusLabel } from '../../services/bookingService';
import { Check, X, Calendar, MapPin, DollarSign } from 'lucide-react';

export const ProviderRequestsPage: React.FC = () => {
  const { user } = useAuth();
  const { providers, bookings, updateBookingStatus } = useData();
  const { formatCurrency } = useLanguage();
  const { addToast } = useToast();

  const currentProvider = providers.find(p => p.userId === user?.id) || providers[0];
  const allRequests = bookings.filter(b => b.providerId === currentProvider.id);

  const handleAccept = (bookingId: string) => {
    updateBookingStatus(bookingId, 'ACCEPTED', 'Accepted by provider');
    addToast('Booking accepted! You can now coordinate on-site assessment.', 'success');
  };

  const handleReject = (bookingId: string) => {
    updateBookingStatus(bookingId, 'REJECTED', 'Declined by provider');
    addToast('Booking request declined.', 'info');
  };

  return (
    <div className="space-y-6 text-left">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Client Service Requests
        </h1>
        <p className="text-xs sm:text-sm text-slate-500">
          Review inbound dispatches from customers in Adama, accept appointments, or adjust scheduling.
        </p>
      </div>

      {allRequests.length > 0 ? (
        <div className="space-y-4">
          {allRequests.map(req => {
            const statusInfo = getStatusLabel(req.status);
            return (
              <div
                key={req.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-xs space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-bold text-slate-900 dark:text-white">
                        {req.customerName}
                      </h3>
                      <span className="text-xs font-mono text-slate-400">
                        #{req.bookingCode}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 mt-0.5">
                      {req.serviceName}
                    </p>
                  </div>

                  <div className="flex items-center sm:flex-col sm:items-end justify-between gap-1">
                    <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${statusInfo.colorClass}`}>
                      {statusInfo.label}
                    </span>
                    <div className="text-right">
                      <span className="text-[10px] text-slate-400 font-semibold block">Estimated Budget</span>
                      <span className="text-sm font-black text-slate-900 dark:text-white tabular-nums">
                        {formatCurrency(req.estimatedBudget)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Details */}
                <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1 font-semibold text-slate-800 dark:text-slate-200">
                      <Calendar className="w-3.5 h-3.5 text-emerald-600" />
                      {req.scheduledDate} at {req.scheduledTime}
                    </span>
                    <span>·</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {req.address}
                    </span>
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 pt-1">
                    <strong className="font-semibold text-slate-500">Customer Description: </strong>
                    {req.description}
                  </p>
                  <p className="text-[11px] text-slate-400">
                    Phone contact: {req.customerPhone}
                  </p>
                </div>

                {/* Actions */}
                {req.status === 'PENDING' && (
                  <div className="flex items-center justify-end gap-3 pt-1 border-t border-slate-100 dark:border-slate-800">
                    <button
                      onClick={() => handleReject(req.id)}
                      className="px-4 py-2 border border-slate-300 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg cursor-pointer"
                    >
                      Decline Request
                    </button>
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => handleAccept(req.id)}
                      leftIcon={<Check className="w-4 h-4" />}
                    >
                      Accept & Confirm Job
                    </Button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <EmptyState
          title="No requests currently"
          description="New incoming dispatches from Adama homeowners and businesses will appear here."
          iconType="inbox"
        />
      )}
    </div>
  );
};
