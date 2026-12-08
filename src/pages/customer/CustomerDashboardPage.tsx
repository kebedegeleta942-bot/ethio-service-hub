import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { useLanguage } from '../../context/LanguageContext';
import { ProviderCard } from '../../components/provider/ProviderCard';
import { BookingRequestModal } from '../../components/booking/BookingRequestModal';
import { ReviewDialog } from '../../components/reviews/ReviewDialog';
import { Provider, Booking } from '../../types';
import { getStatusLabel } from '../../services/bookingService';
import {
  Calendar,
  Clock,
  CheckCircle2,
  Heart,
  ArrowRight,
  MessageSquare,
  MapPin,
  Star
} from 'lucide-react';
import { Button } from '../../components/common/Button';

export const CustomerDashboardPage: React.FC = () => {
  const { user } = useAuth();
  const { bookings, providers } = useData();
  const { formatCurrency } = useLanguage();

  const [bookingProvider, setBookingProvider] = useState<Provider | null>(null);
  const [reviewBooking, setReviewBooking] = useState<Booking | null>(null);

  // Filter bookings for this customer
  const myBookings = bookings.filter(b => b.customerId === user?.id || b.customerId === 'user_cust_1');
  const upcomingBookings = myBookings.filter(b =>
    b.status === 'CONFIRMED' || b.status === 'ACCEPTED' || b.status === 'SCHEDULED' || b.status === 'IN_PROGRESS'
  );
  const pendingRequests = myBookings.filter(b => b.status === 'PENDING' || b.status === 'REQUESTED');
  const completedBookings = myBookings.filter(b =>
    b.status === 'COMPLETED' || b.status === 'PAYMENT_SETTLED_MANUALLY' || b.status === 'REVIEWED'
  );
  const favoriteProviders = providers.filter(p => p.isFavorite);

  // Recommended providers in Adama
  const recommendedProviders = providers.slice(0, 3);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="space-y-8 text-left">
      {/* Header (Section 30) */}
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          {getGreeting()}, {user?.name.split(' ')[0]} 👋
        </h1>
        <p className="text-xs sm:text-sm text-slate-500">
          Manage your service requests, active appointments, and saved specialists in {user?.city || 'Adama'}.
        </p>
      </div>

      {/* 4 Stat Overview Cards (Section 30) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Upcoming Jobs</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 flex items-center justify-center text-emerald-600">
              <Calendar className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-slate-900 dark:text-white tabular-nums">
            {upcomingBookings.length}
          </p>
          <span className="text-[11px] text-slate-400">Confirmed on calendar</span>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Pending Requests</span>
            <div className="w-8 h-8 rounded-lg bg-amber-50 dark:bg-amber-950/40 flex items-center justify-center text-amber-600">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-slate-900 dark:text-white tabular-nums">
            {pendingRequests.length}
          </p>
          <span className="text-[11px] text-slate-400">Awaiting provider response</span>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Completed Services</span>
            <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-950/40 flex items-center justify-center text-blue-600">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-slate-900 dark:text-white tabular-nums">
            {completedBookings.length}
          </p>
          <span className="text-[11px] text-slate-400">Past jobs finished</span>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Favorite Providers</span>
            <div className="w-8 h-8 rounded-lg bg-rose-50 dark:bg-rose-950/40 flex items-center justify-center text-rose-500">
              <Heart className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-slate-900 dark:text-white tabular-nums">
            {favoriteProviders.length}
          </p>
          <span className="text-[11px] text-slate-400">Saved professionals</span>
        </div>
      </div>

      {/* Upcoming / Active Bookings */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Next Scheduled Services
          </h2>
          <Link
            to="/dashboard/bookings"
            className="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline flex items-center gap-1"
          >
            <span>View all bookings</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {upcomingBookings.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {upcomingBookings.map(bk => {
              const statusInfo = getStatusLabel(bk.status);
              return (
                <div
                  key={bk.id}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3 shadow-xs"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <img
                        src={bk.providerAvatar}
                        alt={bk.providerName}
                        className="w-11 h-11 rounded-full object-cover border border-slate-200 dark:border-slate-700"
                        referrerPolicy="no-referrer"
                      />
                      <div>
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white">{bk.providerName}</h3>
                        <p className="text-xs text-slate-500">{bk.serviceName}</p>
                      </div>
                    </div>
                    <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${statusInfo.colorClass}`}>
                      {statusInfo.label}
                    </span>
                  </div>

                  <div className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/50 p-3 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{bk.scheduledDate} at {bk.scheduledTime}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      <span className="truncate">{bk.address}</span>
                    </div>
                  </div>

                  <div className="pt-2 flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900 dark:text-white tabular-nums">
                      Fee: {formatCurrency(bk.estimatedBudget)}
                    </span>
                    <Link
                      to="/dashboard/messages"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>Message</span>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="p-6 bg-white dark:bg-slate-900 border border-dashed border-slate-200 dark:border-slate-800 rounded-xl text-center text-xs text-slate-500">
            No upcoming jobs scheduled. Need something fixed?{' '}
            <Link to="/providers" className="font-bold text-emerald-700 dark:text-emerald-400 hover:underline">
              Find an artisan in Adama →
            </Link>
          </div>
        )}
      </div>

      {/* Recommended Providers */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Recommended In Your Neighborhood
          </h2>
          <Link
            to="/providers"
            className="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline flex items-center gap-1"
          >
            <span>Explore all</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {recommendedProviders.map(prov => (
            <ProviderCard
              key={prov.id}
              provider={prov}
              onRequestBooking={p => setBookingProvider(p)}
            />
          ))}
        </div>
      </div>

      {/* Booking Modal */}
      <BookingRequestModal
        isOpen={!!bookingProvider}
        onClose={() => setBookingProvider(null)}
        provider={bookingProvider}
      />

      {/* Review Dialog */}
      <ReviewDialog
        isOpen={!!reviewBooking}
        onClose={() => setReviewBooking(null)}
        booking={reviewBooking}
      />
    </div>
  );
};
