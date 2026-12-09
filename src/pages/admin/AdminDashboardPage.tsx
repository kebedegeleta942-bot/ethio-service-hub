import React, { useState } from 'react';
import { StatCard } from '../../components/common/StatCard';
import { bucketSeries, dateRangeOf, deltaFromSeries } from '../../lib/trends';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { useLanguage } from '../../context/LanguageContext';
import { mockUsers } from '../../data/mockUsers';
import { 
  Users, 
  Briefcase, 
  Calendar, 
  CheckCircle2, 
  ShieldCheck, 
  Wallet, 
  TrendingUp, 
  Clock, 
  ArrowUpRight,
  Sparkles,
  MapPin,
  ChevronDown
} from 'lucide-react';

import { PlatformRevenueSection } from '../../components/admin/PlatformRevenueSection';
import { BookingActivitySection } from '../../components/admin/BookingActivitySection';
import { PopularCategoriesCard } from '../../components/admin/PopularCategoriesCard';
import { CityPerformanceCard } from '../../components/admin/CityPerformanceCard';
import { RecentBookingsCard } from '../../components/admin/RecentBookingsCard';
import { RecentProvidersCard } from '../../components/admin/RecentProvidersCard';
import { OpenComplaintsCard } from '../../components/admin/OpenComplaintsCard';
import { RecentReviewsCard } from '../../components/admin/RecentReviewsCard';
import { SubscriptionPlansCard } from '../../components/admin/SubscriptionPlansCard';
import { AdminQuickActions } from '../../components/admin/AdminQuickActions';

export const AdminDashboardPage: React.FC = () => {
  const { user } = useAuth();
  const { providers, bookings, verifications } = useData();
  const { formatCurrency } = useLanguage();

  // Sparkline shapes come from the booking records (the headline numbers above are demo totals)
  const bookingSpark = bucketSeries(bookings, b => b.createdAt);
  const completedSpark = bucketSeries(
    bookings.filter(b => b.status === 'COMPLETED' || b.status === 'PAYMENT_SETTLED_MANUALLY' || b.status === 'REVIEWED'),
    b => b.createdAt
  );
  const revenueSpark = bucketSeries(
    bookings.filter(b => b.status === 'COMPLETED' || b.status === 'PAYMENT_SETTLED_MANUALLY' || b.status === 'REVIEWED'),
    b => b.createdAt,
    { getValue: b => b.finalPrice || b.estimatedBudget }
  );

  const [dateRange, setDateRange] = useState<'today' | 'this_week' | 'this_month' | 'custom'>('this_month');

  // KPI data adjusted based on date range selection
  const kpiData = {
    today: {
      users: '12,482',
      usersGrowth: '+34 today',
      providers: '2,841',
      providersGrowth: '+6 today',
      bookings: '184',
      bookingsGrowth: '+12.4% vs yesterday',
      completed: '142',
      completedGrowth: '98% on-time',
      verifications: '84',
      verificationsStatus: 'Requires attention',
      revenue: 'ETB 8,450',
      revenueGrowth: '+14.2% daily run'
    },
    this_week: {
      users: '12,482',
      usersGrowth: '+210 this week',
      providers: '2,841',
      providersGrowth: '+42 this week',
      bookings: '1,840',
      bookingsGrowth: '+8.1% vs last week',
      completed: '1,530',
      completedGrowth: '96.4% success',
      verifications: '84',
      verificationsStatus: 'Requires attention',
      revenue: 'ETB 61,450',
      revenueGrowth: '+12.8% weekly rate'
    },
    this_month: {
      users: '12,482',
      usersGrowth: '+8.4% vs last month',
      providers: '2,841',
      providersGrowth: '+12.2% vs last month',
      bookings: '8,392',
      bookingsGrowth: '+6.7% vs last month',
      completed: '6,927',
      completedGrowth: '+9.1% vs last month',
      verifications: '84',
      verificationsStatus: 'Requires attention',
      revenue: 'ETB 245,800',
      revenueGrowth: '+11.3% vs last month'
    },
    custom: {
      users: '12,482',
      usersGrowth: '+8.4% period',
      providers: '2,841',
      providersGrowth: '+12.2% period',
      bookings: '8,392',
      bookingsGrowth: '+6.7% period',
      completed: '6,927',
      completedGrowth: '+9.1% period',
      verifications: '84',
      verificationsStatus: 'Requires attention',
      revenue: 'ETB 245,800',
      revenueGrowth: '+11.3% period'
    }
  }[dateRange];

  return (
    <div className="space-y-8 text-left max-w-7xl mx-auto">
      {/* SECTION 10: DASHBOARD HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2 border-b border-slate-200/80 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
              Good morning, {user?.name?.split(' ')[0] || 'Admin'}
            </h1>
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Here's what's happening across <span className="font-semibold text-emerald-700 dark:text-emerald-400">ETHIO SERVICEHUB</span> operations today.
          </p>
        </div>

        {/* Reporting Period Selector */}
        <div className="flex items-center gap-2 self-start md:self-auto">
          <div className="inline-flex items-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-1 shadow-2xs text-xs font-semibold">
            <button
              type="button"
              onClick={() => setDateRange('today')}
              className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                dateRange === 'today'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Today
            </button>
            <button
              type="button"
              onClick={() => setDateRange('this_week')}
              className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                dateRange === 'this_week'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              This Week
            </button>
            <button
              type="button"
              onClick={() => setDateRange('this_month')}
              className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                dateRange === 'this_month'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              This Month
            </button>
            <button
              type="button"
              onClick={() => setDateRange('custom')}
              className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                dateRange === 'custom'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Custom Range
            </button>
          </div>
        </div>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <StatCard
          label="Total Users"
          value={kpiData.users}
          icon={Users}
          tone="slate"
          delta={{ text: kpiData.usersGrowth, tone: 'up' }}
        />
        <StatCard
          label="Active Pros"
          value={kpiData.providers}
          icon={Briefcase}
          tone="emerald"
          delta={{ text: kpiData.providersGrowth, tone: 'up' }}
        />
        <StatCard
          label="Total Bookings"
          value={kpiData.bookings}
          icon={Calendar}
          tone="blue"
          delta={{ text: kpiData.bookingsGrowth, tone: 'up' }}
          spark={bookingSpark}
        />
        <StatCard
          label="Completed"
          value={kpiData.completed}
          icon={CheckCircle2}
          tone="teal"
          delta={{ text: kpiData.completedGrowth, tone: 'up' }}
          spark={completedSpark}
        />
        <StatCard
          label="Verification"
          value={kpiData.verifications}
          icon={ShieldCheck}
          tone="amber"
          delta={{ text: kpiData.verificationsStatus, tone: 'warn' }}
        />
        <StatCard
          label="Revenue"
          value={kpiData.revenue}
          icon={Wallet}
          tone="emerald"
          delta={{ text: kpiData.revenueGrowth, tone: 'up' }}
          spark={revenueSpark}
        />
      </div>
      {/* SECTION 23: QUICK ACTIONS */}
      <AdminQuickActions />

      {/* SECTION 19 & 20: PROVIDER VERIFICATION SPOTLIGHT & RECENT PROVIDERS */}
      <RecentProvidersCard />

      {/* SECTION 13 & 24: REVENUE ANALYTICS & BREAKDOWN */}
      <PlatformRevenueSection />

      {/* SECTION 14: BOOKING ACTIVITY CHART */}
      <BookingActivitySection />

      {/* SECTION 15 & 16: POPULAR CATEGORIES & CITY PERFORMANCE */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <PopularCategoriesCard />
        <CityPerformanceCard />
      </div>

      {/* SECTION 17, 18 & 27: RECENT BOOKINGS (EXPLICIT ESTIMATED PRICE) */}
      <RecentBookingsCard />

      {/* SECTION 25: PROVIDER SUBSCRIPTION PLANS */}
      <SubscriptionPlansCard />

      {/* SECTION 21 & 22: RECENT REVIEWS & OPEN COMPLAINTS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <OpenComplaintsCard />
        <RecentReviewsCard />
      </div>
    </div>
  );
};
