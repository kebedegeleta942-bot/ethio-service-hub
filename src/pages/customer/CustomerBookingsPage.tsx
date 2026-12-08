import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { useLanguage } from '../../context/LanguageContext';
import { useToast } from '../../context/ToastContext';
import { Booking, BookingStatus } from '../../types';
import { getStatusLabel } from '../../services/bookingService';
import { ReviewDialog } from '../../components/reviews/ReviewDialog';
import { Modal } from '../../components/common/Modal';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';
import { Select } from '../../components/common/Select';
import { EmptyState } from '../../components/common/EmptyState';
import {
  Calendar,
  MapPin,
  Clock,
  MessageSquare,
  Star,
  XCircle,
  AlertCircle,
  CheckCircle2,
  DollarSign,
  Info
} from 'lucide-react';

export const CustomerBookingsPage: React.FC = () => {
  const { user } = useAuth();
  const { bookings, updateBookingStatus, settleManualBookingPayment } = useData();
  const { formatCurrency } = useLanguage();
  const { addToast } = useToast();

  const [activeTab, setActiveTab] = useState<'ALL' | BookingStatus>('ALL');
  const [reviewBooking, setReviewBooking] = useState<Booking | null>(null);

  // Settlement modal state
  const [settlementBooking, setSettlementBooking] = useState<Booking | null>(null);
  const [agreedPrice, setAgreedPrice] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<'Cash (Direct)' | 'Telebirr (Direct)' | 'CBE Birr (Direct)' | 'Bank Transfer'>('Telebirr (Direct)');
  const [settlementNotes, setSettlementNotes] = useState<string>('');

  // All bookings for this customer
  const customerBookings = bookings.filter(b => b.customerId === user?.id || b.customerId === 'user_cust_1');

  const filteredBookings = activeTab === 'ALL'
    ? customerBookings
    : customerBookings.filter(b => b.status === activeTab);

  const handleCancelBooking = (bookingId: string) => {
    updateBookingStatus(bookingId, 'CANCELLED', 'Cancelled by customer');
    addToast('Booking has been cancelled.', 'info');
  };

  const handleOpenSettlement = (bk: Booking) => {
    setSettlementBooking(bk);
    setAgreedPrice((bk.agreedActualPrice || bk.estimatedBudget || 500).toString());
    setPaymentMethod(bk.paymentSettlementMethod || 'Telebirr (Direct)');
    setSettlementNotes('Paid directly to provider following on-site job completion.');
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
    addToast('Manual payment settlement recorded! You can now review the service.', 'success');
    setSettlementBooking(null);
  };

  const tabs: { id: 'ALL' | BookingStatus; label: string; count: number }[] = [
    { id: 'ALL', label: 'All Bookings', count: customerBookings.length },
    { id: 'REQUESTED', label: 'Requested', count: customerBookings.filter(b => b.status === 'REQUESTED' || b.status === 'PENDING').length },
    { id: 'ACCEPTED', label: 'Accepted', count: customerBookings.filter(b => b.status === 'ACCEPTED' || b.status === 'CONFIRMED').length },
    { id: 'SCHEDULED', label: 'Scheduled', count: customerBookings.filter(b => b.status === 'SCHEDULED').length },
    { id: 'IN_PROGRESS', label: 'In Progress', count: customerBookings.filter(b => b.status === 'IN_PROGRESS').length },
    { id: 'COMPLETED', label: 'Completed', count: customerBookings.filter(b => b.status === 'COMPLETED').length },
    { id: 'PAYMENT_SETTLED_MANUALLY', label: 'Settled Directly', count: customerBookings.filter(b => b.status === 'PAYMENT_SETTLED_MANUALLY').length }
  ];

  return (
    <div className="space-y-6 text-left">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            My Service Bookings
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Track appointments through assessment, on-site execution, direct settlement, and reviews.
          </p>
        </div>

        <Link
          to="/providers"
          className="inline-flex items-center justify-center px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold rounded-lg shadow-sm transition-colors"
        >
          Book New Service
        </Link>
      </div>

      {/* Notice on Direct Payment Rules */}
      <div className="p-3.5 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl flex items-start gap-3 text-xs text-slate-600 dark:text-slate-300">
        <Info className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold text-slate-900 dark:text-white">Direct Customer ↔ Provider Payment Policy:</span>
          <p className="mt-0.5">
            Ethio ServiceHub does not charge your card or hold escrow. You and the provider agree on the final amount after in-person assessment, and you pay the provider directly (Cash, Telebirr, or CBE Birr) when satisfied.
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 overflow-x-auto pb-1">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`pb-2.5 px-3 text-xs font-bold border-b-2 transition-colors whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
              activeTab === tab.id
                ? 'border-emerald-600 text-emerald-700 dark:text-emerald-400'
                : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <span>{tab.label}</span>
            <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
              activeTab === tab.id ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
            }`}>
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* Bookings List */}
      {filteredBookings.length > 0 ? (
        <div className="space-y-4">
          {filteredBookings.map(bk => {
            const statusInfo = getStatusLabel(bk.status);
            const isSettled = bk.status === 'PAYMENT_SETTLED_MANUALLY' || bk.status === 'REVIEWED';

            return (
              <div
                key={bk.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-xs space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-start gap-3.5">
                    <img
                      src={bk.providerAvatar}
                      alt={bk.providerName}
                      className="w-12 h-12 rounded-full object-cover border border-slate-200 dark:border-slate-700 shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                          {bk.providerName}
                        </h3>
                        <span className="text-[11px] font-mono text-slate-400">
                          #{bk.bookingCode}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 mt-0.5">
                        {bk.serviceName}
                      </p>
                      <div className="flex items-center gap-2 text-xs text-slate-400 mt-1 flex-wrap">
                        <span>Booked on {new Date(bk.createdAt).toLocaleDateString()}</span>
                        <span>·</span>
                        <span className="capitalize">{bk.providerCategory.replace('-', ' ')}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center sm:flex-col sm:items-end justify-between gap-1">
                    <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${statusInfo.colorClass}`}>
                      {statusInfo.label}
                    </span>

                    <div className="text-right">
                      <span className="text-[10px] text-slate-400 block font-semibold">
                        {isSettled ? 'Actual Agreed Payment' : 'Estimated Budget'}
                      </span>
                      <span className="text-sm font-black text-slate-900 dark:text-white tabular-nums">
                        {formatCurrency(bk.agreedActualPrice || bk.finalPrice || bk.estimatedBudget)}
                      </span>
                      {bk.paymentSettlementMethod && (
                        <span className="text-[10px] text-emerald-600 dark:text-emerald-400 block">
                          Paid directly via {bk.paymentSettlementMethod}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Details box */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg text-xs text-slate-600 dark:text-slate-400">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Scheduled: <strong>{bk.scheduledDate}</strong> at <strong>{bk.scheduledTime}</strong></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                    <span className="truncate">{bk.address}</span>
                  </div>
                  <div className="sm:col-span-2 pt-1 border-t border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300">
                    <span className="font-semibold">Job Notes: </span>
                    <span>{bk.description}</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-between pt-1 border-t border-slate-100 dark:border-slate-800 flex-wrap gap-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <Link
                      to="/dashboard/messages"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>Message Provider</span>
                    </Link>

                    {/* Step: COMPLETED -> Settle Manual Payment */}
                    {bk.status === 'COMPLETED' && (
                      <Button
                        size="sm"
                        variant="primary"
                        onClick={() => handleOpenSettlement(bk)}
                        leftIcon={<CheckCircle2 className="w-3.5 h-3.5" />}
                      >
                        Confirm Manual Payment Settled
                      </Button>
                    )}

                    {/* Step: PAYMENT_SETTLED_MANUALLY / REVIEWED -> Rate & Review */}
                    {(bk.status === 'PAYMENT_SETTLED_MANUALLY' || bk.status === 'REVIEWED') && (
                      <Button
                        size="sm"
                        variant={bk.hasReview ? 'outline' : 'primary'}
                        onClick={() => setReviewBooking(bk)}
                        leftIcon={<Star className="w-3.5 h-3.5" />}
                      >
                        {bk.hasReview ? 'View Review' : 'Rate & Review Provider'}
                      </Button>
                    )}
                  </div>

                  {(bk.status === 'REQUESTED' || bk.status === 'PENDING') && (
                    <button
                      onClick={() => handleCancelBooking(bk.id)}
                      className="text-xs font-semibold text-rose-600 dark:text-rose-400 hover:underline cursor-pointer flex items-center gap-1"
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      <span>Cancel Request</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <EmptyState
          title={`No ${activeTab !== 'ALL' ? activeTab.toLowerCase() : ''} bookings found`}
          description="You do not have any requests in this filter category."
          actionText="Find Services in Adama"
          onAction={() => {}}
          iconType="inbox"
        />
      )}

      {/* Manual Payment Settlement Modal */}
      {settlementBooking && (
        <Modal
          isOpen={!!settlementBooking}
          onClose={() => setSettlementBooking(null)}
          title="Confirm Direct Manual Payment"
          description={`Record the actual payment settled directly between you and ${settlementBooking.providerName}.`}
        >
          <form onSubmit={handleConfirmSettlement} className="space-y-4 text-left">
            <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-xl text-xs text-emerald-900 dark:text-emerald-200">
              <span className="font-bold block">Direct Customer ↔ Provider Settlement:</span>
              <span>
                Please specify the exact amount agreed upon and paid to the technician. Ethio ServiceHub does not collect or deduct fees from this amount.
              </span>
            </div>

            <Input
              type="number"
              label="Agreed Actual Payment (ETB)"
              value={agreedPrice}
              onChange={e => setAgreedPrice(e.target.value)}
              helperText={`Initial estimate was ${formatCurrency(settlementBooking.estimatedBudget)}.`}
              required
            />

            <Select
              label="Direct Payment Method Used"
              value={paymentMethod}
              onChange={e => setPaymentMethod(e.target.value as any)}
              options={[
                { value: 'Telebirr (Direct)', label: 'Telebirr (Direct to Provider)' },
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
                placeholder="e.g. Paid in full following inspection and testing..."
                className="w-full text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white p-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-2">
              <Button variant="outline" type="button" onClick={() => setSettlementBooking(null)}>
                Cancel
              </Button>
              <Button variant="primary" type="submit">
                Confirm Payment Settled
              </Button>
            </div>
          </form>
        </Modal>
      )}

      {/* Review Dialog */}
      <ReviewDialog
        isOpen={!!reviewBooking}
        onClose={() => setReviewBooking(null)}
        booking={reviewBooking}
      />
    </div>
  );
};
