import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { useLanguage } from '../../context/LanguageContext';
import { useToast } from '../../context/ToastContext';
import { getStatusLabel } from '../../services/bookingService';
import { Button } from '../../components/common/Button';
import {
  Inbox,
  Calendar,
  CheckCircle2,
  Star,
  Wallet,
  ArrowRight,
  Clock,
  MapPin,
  Check,
  X,
  TrendingUp
} from 'lucide-react';

export const ProviderDashboardPage: React.FC = () => {
  const { user } = useAuth();
  const { providers, bookings, reviews, updateBookingStatus } = useData();
  const { formatCurrency } = useLanguage();
  const { addToast } = useToast();

  const currentProvider = providers.find(p => p.userId === user?.id) || providers[0];
  const providerBookings = bookings.filter(b => b.providerId === currentProvider.id);
  const pendingRequests = providerBookings.filter(b => b.status === 'PENDING');
  const upcomingJobs = providerBookings.filter(b => b.status === 'CONFIRMED' || b.status === 'IN_PROGRESS');
  const completedJobs = providerBookings.filter(b => b.status === 'COMPLETED');
  const providerReviews = reviews.filter(r => r.providerId === currentProvider.id);

  // Compute total demo earnings in ETB
  const totalEarnings = completedJobs.reduce((sum, b) => sum + (b.finalPrice || b.estimatedBudget), 0) + 14500;

  const handleAcceptRequest = (bookingId: string) => {
    updateBookingStatus(bookingId, 'CONFIRMED', 'Accepted by technician');
    addToast('Booking request accepted! Customer has been notified.', 'success');
  };

  const handleRejectRequest = (bookingId: string) => {
    updateBookingStatus(bookingId, 'REJECTED', 'Declined by technician due to scheduling');
    addToast('Booking request declined.', 'info');
  };

  return (
    <div className="space-y-8 text-left">
      {/* Welcome banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Provider Dashboard
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Welcome back, {currentProvider.ownerName} ({currentProvider.businessName})
          </p>
        </div>

        <Link
          to={`/providers/${currentProvider.id}`}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline"
        >
          <span>View Public Profile</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* 5 Metric Cards (Section 39) */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">New Requests</span>
            <Inbox className="w-4 h-4 text-amber-500" />
          </div>
          <p className="text-2xl font-black text-slate-900 dark:text-white tabular-nums">
            {pendingRequests.length}
          </p>
          <span className="text-[10px] text-amber-600 font-semibold">Requires response</span>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Upcoming Jobs</span>
            <Calendar className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-black text-slate-900 dark:text-white tabular-nums">
            {upcomingJobs.length}
          </p>
          <span className="text-[10px] text-slate-400">Scheduled on calendar</span>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Completed Jobs</span>
            <CheckCircle2 className="w-4 h-4 text-blue-600" />
          </div>
          <p className="text-2xl font-black text-slate-900 dark:text-white tabular-nums">
            {currentProvider.completedJobs}
          </p>
          <span className="text-[10px] text-emerald-600 font-semibold">Lifetime jobs done</span>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Average Rating</span>
            <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
          </div>
          <p className="text-2xl font-black text-slate-900 dark:text-white tabular-nums">
            {currentProvider.rating.toFixed(1)} ★
          </p>
          <span className="text-[10px] text-slate-400">From {currentProvider.reviewCount} reviews</span>
        </div>

        <div className="col-span-2 lg:col-span-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Total Revenue</span>
            <Wallet className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-black text-slate-900 dark:text-white tabular-nums">
            {formatCurrency(totalEarnings)}
          </p>
          <span className="text-[10px] text-emerald-600 font-semibold">+18% this month</span>
        </div>
      </div>

      {/* Recent Requests Section (Section 39) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <span>Incoming Client Requests</span>
            {pendingRequests.length > 0 && (
              <span className="text-xs px-2 py-0.5 rounded-full bg-amber-500 text-white font-bold">
                {pendingRequests.length} pending
              </span>
            )}
          </h2>
          <Link
            to="/provider/requests"
            className="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline"
          >
            View all requests →
          </Link>
        </div>

        {pendingRequests.length > 0 ? (
          <div className="space-y-3">
            {pendingRequests.map(req => (
              <div
                key={req.id}
                className="bg-white dark:bg-slate-900 border border-amber-200 dark:border-amber-900/40 rounded-xl p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-slate-900 dark:text-white">
                      {req.customerName}
                    </span>
                    <span className="text-[11px] font-mono text-slate-400">
                      #{req.bookingCode}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                    {req.serviceName}
                  </p>
                  <p className="text-xs text-slate-500 max-w-xl">
                    "{req.description}"
                  </p>
                  <div className="flex items-center gap-3 text-xs text-slate-400 pt-1 flex-wrap">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {req.scheduledDate} ({req.scheduledTime})
                    </span>
                    <span>·</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {req.address}
                    </span>
                    <span>·</span>
                    <strong className="text-slate-700 dark:text-slate-300">
                      Budget: {formatCurrency(req.estimatedBudget)}
                    </strong>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => handleRejectRequest(req.id)}
                    className="px-3 py-1.5 border border-slate-300 dark:border-slate-700 text-xs font-bold text-slate-600 dark:text-slate-300 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    Decline
                  </button>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => handleAcceptRequest(req.id)}
                    leftIcon={<Check className="w-3.5 h-3.5" />}
                  >
                    Accept Request
                  </Button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-center text-xs text-slate-500">
            No pending requests at the moment. All new client dispatches in Adama will appear here.
          </div>
        )}
      </div>

      {/* Performance & Jobs Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Jobs */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Upcoming Scheduled Jobs
            </h3>
            <Link
              to="/provider/bookings"
              className="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline"
            >
              Calendar →
            </Link>
          </div>

          {upcomingJobs.length > 0 ? (
            <div className="space-y-3">
              {upcomingJobs.slice(0, 3).map(job => (
                <div
                  key={job.id}
                  className="p-3.5 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 flex items-center justify-between text-xs"
                >
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white">{job.customerName}</h4>
                    <p className="text-slate-500">{job.serviceName}</p>
                    <span className="text-[11px] text-emerald-600 font-medium">
                      {job.scheduledDate} at {job.scheduledTime}
                    </span>
                  </div>
                  <span className="font-bold text-slate-900 dark:text-white tabular-nums">
                    {formatCurrency(job.estimatedBudget)}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-slate-400">No active confirmed appointments today.</p>
          )}
        </div>

        {/* Recent Reviews */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Recent Customer Reviews
            </h3>
            <Link
              to="/provider/reviews"
              className="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline"
            >
              All reviews →
            </Link>
          </div>

          <div className="space-y-3">
            {providerReviews.slice(0, 2).map(r => (
              <div
                key={r.id}
                className="p-3.5 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 space-y-1.5 text-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900 dark:text-white">{r.customerName}</span>
                  <span className="text-amber-500 font-bold tabular-nums">{'★'.repeat(r.rating)}</span>
                </div>
                <p className="text-slate-600 dark:text-slate-300 line-clamp-2">
                  "{r.comment}"
                </p>
                <span className="text-[10px] text-slate-400 block">{r.serviceName}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
