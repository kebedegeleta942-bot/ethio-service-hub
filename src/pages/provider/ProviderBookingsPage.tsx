import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { useLanguage } from '../../context/LanguageContext';
import { useToast } from '../../context/ToastContext';
import { Booking, BookingStatus } from '../../types';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';
import { Input } from '../../components/common/Input';
import { Select } from '../../components/common/Select';
import { getStatusLabel } from '../../services/bookingService';
import {
  Calendar as CalendarIcon,
  List,
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
  Play,
  DollarSign,
  Info,
  Star
} from 'lucide-react';

export const ProviderBookingsPage: React.FC = () => {
  const { user } = useAuth();
  const { providers, bookings, updateBookingStatus, settleManualBookingPayment } = useData();
  const { formatCurrency } = useLanguage();
  const { addToast } = useToast();

  const [viewMode, setViewMode] = useState<'list' | 'calendar'>('list');
  const [statusFilter, setStatusFilter] = useState<'ALL' | BookingStatus>('ALL');

  // Settlement Modal state
  const [settlementBooking, setSettlementBooking] = useState<Booking | null>(null);
  const [agreedPrice, setAgreedPrice] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<'Cash (Direct)' | 'Telebirr (Direct)' | 'CBE Birr (Direct)' | 'Bank Transfer'>('Telebirr (Direct)');
  const [settlementNotes, setSettlementNotes] = useState<string>('');

  const currentProvider = providers.find(p => p.userId === user?.id) || providers[0];
  const providerJobs = bookings.filter(b => b.providerId === currentProvider.id);

  const filteredJobs = statusFilter === 'ALL'
    ? providerJobs
    : providerJobs.filter(b => b.status === statusFilter);

  const handleStartJob = (bookingId: string) => {
    updateBookingStatus(bookingId, 'IN_PROGRESS', 'Technician arrived on site and commenced work');
    addToast('Job status set to In Progress.', 'info');
  };

  const handleMarkComplete = (bookingId: string) => {
    updateBookingStatus(bookingId, 'COMPLETED', 'Physical work completed by technician');
    addToast('Work marked as completed! You can now record the direct manual settlement.', 'success');
  };

  const handleOpenSettlement = (job: Booking) => {
    setSettlementBooking(job);
    setAgreedPrice((job.agreedActualPrice || job.finalPrice || job.estimatedBudget || 500).toString());
    setPaymentMethod(job.paymentSettlementMethod || 'Telebirr (Direct)');
    setSettlementNotes('Received payment directly from customer following work completion.');
  };

  const handleConfirmSettlement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!settlementBooking) return;

    settleManualBookingPayment(
      settlementBooking.id,
      Number(agreedPrice) || settlementBooking.estimatedBudget,
      paymentMethod,
      settlementNotes
    );
    addToast('Manual direct payment confirmed and recorded!', 'success');
    setSettlementBooking(null);
  };

  return (
    <div className="space-y-6 text-left">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Bookings & Work Orders Schedule
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Manage scheduled repairs, track on-site execution, and confirm direct manual settlements with clients.
          </p>
        </div>

        {/* View Switcher */}
        <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg shrink-0">
          <button
            onClick={() => setViewMode('list')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors flex items-center gap-1.5 cursor-pointer ${
              viewMode === 'list'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            <List className="w-3.5 h-3.5" />
            <span>List View</span>
          </button>
          <button
            onClick={() => setViewMode('calendar')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors flex items-center gap-1.5 cursor-pointer ${
              viewMode === 'calendar'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            <CalendarIcon className="w-3.5 h-3.5" />
            <span>Calendar View</span>
          </button>
        </div>
      </div>

      {/* Direct Payment Policy Banner */}
      <div className="p-3.5 bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 rounded-xl flex items-start gap-3 text-xs text-slate-700 dark:text-slate-300">
        <Info className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold text-slate-900 dark:text-white">Direct Client ↔ Provider Settlement:</span>
          <p className="mt-0.5 text-slate-600 dark:text-slate-300">
            Ethio ServiceHub does not deduct commission from your service jobs. You collect 100% of the agreed amount directly from the customer on-site via Cash, Telebirr, or CBE Birr.
          </p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 overflow-x-auto pb-1">
        {[
          { id: 'ALL', label: `All Jobs (${providerJobs.length})` },
          { id: 'ACCEPTED', label: 'Accepted' },
          { id: 'SCHEDULED', label: 'Scheduled' },
          { id: 'IN_PROGRESS', label: 'In Progress' },
          { id: 'COMPLETED', label: 'Work Completed' },
          { id: 'PAYMENT_SETTLED_MANUALLY', label: 'Settled Directly' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setStatusFilter(tab.id as any)}
            className={`pb-2.5 px-3 text-xs font-bold border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
              statusFilter === tab.id
                ? 'border-emerald-600 text-emerald-700 dark:text-emerald-400'
                : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {viewMode === 'list' ? (
        <div className="space-y-4">
          {filteredJobs.map(job => {
            const statusInfo = getStatusLabel(job.status);
            const isSettled = job.status === 'PAYMENT_SETTLED_MANUALLY' || job.status === 'REVIEWED';

            return (
              <div
                key={job.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-xs space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-bold text-slate-900 dark:text-white">
                        {job.customerName}
                      </h3>
                      <span className="text-xs font-mono text-slate-400">
                        #{job.bookingCode}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                      {job.serviceName}
                    </p>
                  </div>

                  <div className="flex items-center sm:flex-col sm:items-end justify-between gap-1">
                    <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${statusInfo.colorClass}`}>
                      {statusInfo.label}
                    </span>

                    <div className="text-right">
                      <span className="text-[10px] text-slate-400 block font-semibold">
                        {isSettled ? 'Agreed & Settled Directly' : 'Estimated Budget'}
                      </span>
                      <span className="text-sm font-black text-slate-900 dark:text-white tabular-nums">
                        {formatCurrency(job.agreedActualPrice || job.finalPrice || job.estimatedBudget)}
                      </span>
                      {job.paymentSettlementMethod && (
                        <span className="text-[10px] text-emerald-600 dark:text-emerald-400 block">
                          Paid via {job.paymentSettlementMethod}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Details */}
                <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1 font-semibold text-slate-800 dark:text-slate-200">
                      <Clock className="w-3.5 h-3.5 text-emerald-600" />
                      {job.scheduledDate} at {job.scheduledTime}
                    </span>
                    <span>·</span>
                    <span className="flex items-center gap-1 text-slate-500">
                      <Phone className="w-3.5 h-3.5" />
                      {job.customerPhone}
                    </span>
                  </div>

                  <div className="flex items-center gap-1 text-slate-600 dark:text-slate-300">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span>{job.address}</span>
                  </div>

                  {job.description && (
                    <div className="pt-1 border-t border-slate-200/50 dark:border-slate-700/50 text-slate-700 dark:text-slate-300">
                      <strong>Client Note:</strong> {job.description}
                    </div>
                  )}
                </div>

                {/* Action Bar */}
                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between flex-wrap gap-2">
                  <div className="text-xs text-slate-400">
                    {job.status === 'COMPLETED' && 'Physical work finished. Awaiting manual settlement.'}
                    {job.status === 'PAYMENT_SETTLED_MANUALLY' && '✓ Payment received directly from client.'}
                    {job.status === 'REVIEWED' && '✓ Client has submitted a review for this job.'}
                  </div>

                  <div className="flex items-center gap-2">
                    {/* Status: ACCEPTED or SCHEDULED -> Start Job */}
                    {(job.status === 'ACCEPTED' || job.status === 'SCHEDULED' || job.status === 'CONFIRMED') && (
                      <Button
                        size="sm"
                        variant="primary"
                        onClick={() => handleStartJob(job.id)}
                        leftIcon={<Play className="w-3.5 h-3.5" />}
                      >
                        Start Work (In Progress)
                      </Button>
                    )}

                    {/* Status: IN_PROGRESS -> Mark Complete */}
                    {job.status === 'IN_PROGRESS' && (
                      <Button
                        size="sm"
                        variant="primary"
                        onClick={() => handleMarkComplete(job.id)}
                        leftIcon={<CheckCircle2 className="w-3.5 h-3.5" />}
                      >
                        Mark Work Completed
                      </Button>
                    )}

                    {/* Status: COMPLETED -> Record Manual Settlement */}
                    {job.status === 'COMPLETED' && (
                      <Button
                        size="sm"
                        variant="primary"
                        onClick={() => handleOpenSettlement(job)}
                        leftIcon={<DollarSign className="w-3.5 h-3.5" />}
                      >
                        Record Manual Settlement
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Calendar View */
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 text-center space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            Upcoming Bookings Calendar (Adama Schedule)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {providerJobs.slice(0, 6).map(j => (
              <div key={j.id} className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl text-left space-y-1 text-xs border border-slate-200/50 dark:border-slate-700">
                <div className="font-bold text-emerald-700 dark:text-emerald-400">{j.scheduledDate} · {j.scheduledTime}</div>
                <div className="font-semibold text-slate-800 dark:text-slate-200">{j.customerName}</div>
                <div className="text-[11px] text-slate-500">{j.serviceName}</div>
                <div className="text-[10px] text-slate-400 pt-1">Est: {formatCurrency(j.estimatedBudget)}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Manual Settlement Modal */}
      {settlementBooking && (
        <Modal
          isOpen={!!settlementBooking}
          onClose={() => setSettlementBooking(null)}
          title="Record Direct Manual Settlement"
          description={`Record the final agreed payment received directly from ${settlementBooking.customerName}.`}
        >
          <form onSubmit={handleConfirmSettlement} className="space-y-4 text-left">
            <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-xl text-xs text-emerald-900 dark:text-emerald-200">
              <span className="font-bold block">100% Direct Provider Earnings:</span>
              <span>
                You keep 100% of this payment. Ethio ServiceHub does not charge commissions on client job earnings.
              </span>
            </div>

            <Input
              type="number"
              label="Actual Agreed Payment (ETB)"
              value={agreedPrice}
              onChange={e => setAgreedPrice(e.target.value)}
              helperText={`Initial customer budget estimate was ${formatCurrency(settlementBooking.estimatedBudget)}.`}
              required
            />

            <Select
              label="Payment Method Received"
              value={paymentMethod}
              onChange={e => setPaymentMethod(e.target.value as any)}
              options={[
                { value: 'Telebirr (Direct)', label: 'Telebirr (Direct Transfer)' },
                { value: 'Cash (Direct)', label: 'Cash on Site' },
                { value: 'CBE Birr (Direct)', label: 'CBE Birr (Direct Transfer)' },
                { value: 'Bank Transfer', label: 'Commercial Bank Account Transfer' }
              ]}
            />

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Settlement Notes (Optional)
              </label>
              <textarea
                rows={2}
                value={settlementNotes}
                onChange={e => setSettlementNotes(e.target.value)}
                placeholder="e.g. Paid in full upon testing and customer sign-off..."
                className="w-full text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white p-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-2">
              <Button variant="outline" type="button" onClick={() => setSettlementBooking(null)}>
                Cancel
              </Button>
              <Button variant="primary" type="submit">
                Confirm Settlement
              </Button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};
