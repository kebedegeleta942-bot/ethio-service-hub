import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { useLanguage } from '../../context/LanguageContext';
import { useToast } from '../../context/ToastContext';
import { Button } from '../../components/common/Button';
import { 
  Wallet, 
  ArrowUpRight, 
  Clock, 
  AlertCircle, 
  CheckCircle2, 
  CreditCard, 
  Sparkles, 
  ShieldCheck, 
  Receipt,
  Download,
  Info
} from 'lucide-react';

export const ProviderEarningsPage: React.FC = () => {
  const { user } = useAuth();
  const { providers, bookings, platformRules } = useData();
  const { formatCurrency } = useLanguage();
  const { addToast } = useToast();

  const [activeTab, setActiveTab] = useState<'job_earnings' | 'platform_billing'>('job_earnings');
  const [currentPlan, setCurrentPlan] = useState<'free' | 'pro' | 'business'>('pro');

  const currentProvider = providers.find(p => p.userId === user?.id) || providers[0];
  const completedJobs = bookings.filter(b => 
    b.providerId === currentProvider.id && 
    (b.status === 'COMPLETED' || b.status === 'PAYMENT_SETTLED_MANUALLY' || b.status === 'REVIEWED')
  );

  const earnedFromJobs = completedJobs.reduce((acc, j) => acc + (j.agreedActualPrice || j.finalPrice || j.estimatedBudget), 0);
  const totalEarned = earnedFromJobs + 18500;
  const thisMonth = earnedFromJobs + 4200;

  // Mock platform transactions (subscriptions & add-on services)
  const [platformTransactions, setPlatformTransactions] = useState([
    {
      id: 'tx_sub_101',
      date: 'Sep 01, 2026',
      description: 'Pro Provider Subscription (September 2026)',
      amount: platformRules.providerSubscriptions.pro || 499,
      method: 'Telebirr',
      reference: 'TB-98234-AD',
      status: 'Paid'
    },
    {
      id: 'tx_feat_102',
      date: 'Sep 10, 2026',
      description: 'Featured Top Listing (7 Days - Adama Zone)',
      amount: platformRules.featuredListingFeeWeekly || 250,
      method: 'CBE Birr',
      reference: 'CBE-44120-X',
      status: 'Paid'
    },
    {
      id: 'tx_sub_100',
      date: 'Aug 01, 2026',
      description: 'Pro Provider Subscription (August 2026)',
      amount: platformRules.providerSubscriptions.pro || 499,
      method: 'Telebirr',
      reference: 'TB-87112-AD',
      status: 'Paid'
    }
  ]);

  const handleUpgradePlan = (plan: 'free' | 'pro' | 'business') => {
    setCurrentPlan(plan);
    if (plan !== 'free') {
      const fee = plan === 'pro' ? platformRules.providerSubscriptions.pro : platformRules.providerSubscriptions.business;
      const newTx = {
        id: `tx_${Date.now()}`,
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        description: `${plan.toUpperCase()} Plan Subscription Renewal`,
        amount: fee,
        method: 'Telebirr',
        reference: `TB-${Math.floor(10000 + Math.random() * 90000)}-AD`,
        status: 'Paid'
      };
      setPlatformTransactions(prev => [newTx, ...prev]);
      addToast(`Switched to ${plan.toUpperCase()} Plan (ETB ${fee}/month). Billed to Telebirr.`, 'success');
    } else {
      addToast('Switched to Free Tier.', 'info');
    }
  };

  const handlePurchaseBoost = () => {
    const newTx = {
      id: `tx_${Date.now()}`,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      description: '3-Day Provider Search Boost (Priority Adama)',
      amount: platformRules.searchBoostFee3Days,
      method: 'Telebirr',
      reference: `TB-${Math.floor(10000 + Math.random() * 90000)}-AD`,
      status: 'Paid'
    };
    setPlatformTransactions(prev => [newTx, ...prev]);
    addToast('Search Boost activated for 3 days! Charged to Telebirr.', 'success');
  };

  return (
    <div className="space-y-6 text-left max-w-5xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Financial Ledger & Platform Fees
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Differentiate between direct customer service settlements and ServiceHub platform subscription fees.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl shrink-0">
          <button
            onClick={() => setActiveTab('job_earnings')}
            className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'job_earnings'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Wallet className="w-3.5 h-3.5" />
            <span>Customer Job Settlements</span>
          </button>

          <button
            onClick={() => setActiveTab('platform_billing')}
            className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'platform_billing'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <CreditCard className="w-3.5 h-3.5" />
            <span>ServiceHub Platform Billing</span>
          </button>
        </div>
      </div>

      {activeTab === 'job_earnings' ? (
        <div className="space-y-6">
          {/* Explicit Business Rule Notice */}
          <div className="p-4 bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 rounded-2xl flex items-start gap-3.5 text-xs text-slate-700 dark:text-slate-300">
            <Info className="w-5 h-5 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="font-bold text-emerald-950 dark:text-emerald-200 text-sm">
                100% Direct Job Earnings (No Platform Commission)
              </p>
              <p>
                Service payments happen manually between <strong>Customer ↔ Provider</strong> (Cash, Telebirr direct, or CBE Birr direct). The figures below represent agreed settlements negotiated following on-site assessment.
              </p>
            </div>
          </div>

          {/* Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-2">
              <span className="text-xs font-semibold text-slate-500">Total Client Job Earnings</span>
              <p className="text-2xl font-black text-slate-900 dark:text-white tabular-nums">
                {formatCurrency(totalEarned)}
              </p>
              <span className="text-[11px] text-emerald-600 font-semibold block">100% received directly by you</span>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-2">
              <span className="text-xs font-semibold text-slate-500">Earned This Month</span>
              <p className="text-2xl font-black text-slate-900 dark:text-white tabular-nums">
                {formatCurrency(thisMonth)}
              </p>
              <span className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1">
                <ArrowUpRight className="w-3.5 h-3.5" />
                Direct mobile money & cash
              </span>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-2">
              <span className="text-xs font-semibold text-slate-500">Completed Service Orders</span>
              <p className="text-2xl font-black text-slate-900 dark:text-white tabular-nums">
                {currentProvider.completedJobs}
              </p>
              <span className="text-[11px] text-slate-400 block">Across Adama zones</span>
            </div>
          </div>

          {/* Job Settlements Table */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-xs">
            <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <div>
                <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                  Direct Customer Job Settlements
                </h2>
                <p className="text-xs text-slate-500">
                  Agreed amounts settled directly between customer and provider on-site.
                </p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="table-modern w-full text-xs text-left">
                <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 uppercase tracking-wider font-semibold">
                  <tr>
                    <th scope="col" className="py-3 px-4">Client</th>
                    <th scope="col" className="py-3 px-4">Service</th>
                    <th scope="col" className="py-3 px-4">Initial Estimate</th>
                    <th scope="col" className="py-3 px-4">Agreed Settlement</th>
                    <th scope="col" className="py-3 px-4">Direct Channel</th>
                    <th scope="col" className="py-3 px-4 text-center">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {completedJobs.map(job => (
                    <tr key={job.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                      <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-white">
                        {job.customerName}
                        <span className="text-[10px] text-slate-400 block font-normal">#{job.bookingCode}</span>
                      </td>
                      <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300">
                        {job.serviceName}
                      </td>
                      <td className="py-3.5 px-4 text-slate-500">
                        {formatCurrency(job.estimatedBudget)}
                      </td>
                      <td className="py-3.5 px-4 font-extrabold text-slate-900 dark:text-white tabular-nums">
                        {formatCurrency(job.agreedActualPrice || job.finalPrice || job.estimatedBudget)}
                      </td>
                      <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300">
                        <span className="font-medium">{job.paymentSettlementMethod || 'Telebirr (Direct)'}</span>
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-800">
                          Directly Received
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        /* Tab 2: SERVICEHUB PLATFORM BILLING */
        <div className="space-y-6">
          <div className="p-4 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-2xl flex items-start gap-3.5 text-xs text-slate-700 dark:text-slate-300">
            <Info className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="font-bold text-slate-900 dark:text-white text-sm">
                ServiceHub Platform Invoices & Subscription Fees
              </p>
              <p>
                Unlike client service jobs, monthly plans and featured listings are <strong>actual ServiceHub financial transactions</strong> for hosting your business listing and marketing services in Adama.
              </p>
            </div>
          </div>

          {/* Subscriptions Plans Card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Provider Subscription Tier
                </h3>
                <p className="text-xs text-slate-500">
                  Current Tier: <strong className="uppercase text-emerald-700 dark:text-emerald-400">{currentPlan}</strong>
                </p>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={handlePurchaseBoost}
                  leftIcon={<Sparkles className="w-3.5 h-3.5 text-amber-500" />}
                >
                  Buy 3-Day Boost (ETB {platformRules.searchBoostFee3Days})
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              {/* Free Plan */}
              <div className={`p-4 rounded-xl border flex flex-col justify-between space-y-3 ${
                currentPlan === 'free'
                  ? 'border-emerald-600 bg-emerald-50/30 dark:bg-emerald-950/20'
                  : 'border-slate-200 dark:border-slate-800'
              }`}>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">Free Plan</h4>
                  <div className="text-xl font-extrabold text-slate-900 dark:text-white mt-1">ETB 0 <span className="text-xs font-normal text-slate-400">/mo</span></div>
                  <ul className="text-xs text-slate-600 dark:text-slate-400 space-y-1.5 mt-3">
                    <li>• Up to 3 active services</li>
                    <li>• Standard city search</li>
                    <li>• Direct client inquiries</li>
                  </ul>
                </div>
                <Button
                  size="sm"
                  variant={currentPlan === 'free' ? 'outline' : 'secondary'}
                  onClick={() => handleUpgradePlan('free')}
                  disabled={currentPlan === 'free'}
                >
                  {currentPlan === 'free' ? 'Current Plan' : 'Select Free'}
                </Button>
              </div>

              {/* Pro Plan */}
              <div className={`p-4 rounded-xl border flex flex-col justify-between space-y-3 relative ${
                currentPlan === 'pro'
                  ? 'border-emerald-600 bg-emerald-50/40 dark:bg-emerald-950/20 ring-1 ring-emerald-500'
                  : 'border-slate-200 dark:border-slate-800'
              }`}>
                <span className="absolute -top-2.5 right-4 bg-emerald-700 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                  Recommended
                </span>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">Pro Plan</h4>
                  <div className="text-xl font-extrabold text-slate-900 dark:text-white mt-1">
                    {formatCurrency(platformRules.providerSubscriptions.pro)} <span className="text-xs font-normal text-slate-400">/mo</span>
                  </div>
                  <ul className="text-xs text-slate-600 dark:text-slate-400 space-y-1.5 mt-3">
                    <li>• Up to 15 active services</li>
                    <li>• Verified Badge boost</li>
                    <li>• Analytics & performance metrics</li>
                    <li>• Portfolio gallery showcase</li>
                  </ul>
                </div>
                <Button
                  size="sm"
                  variant={currentPlan === 'pro' ? 'primary' : 'outline'}
                  onClick={() => handleUpgradePlan('pro')}
                  disabled={currentPlan === 'pro'}
                >
                  {currentPlan === 'pro' ? 'Current Plan (Active)' : 'Upgrade to Pro'}
                </Button>
              </div>

              {/* Business Plan */}
              <div className={`p-4 rounded-xl border flex flex-col justify-between space-y-3 ${
                currentPlan === 'business'
                  ? 'border-emerald-600 bg-emerald-50/40 dark:bg-emerald-950/20'
                  : 'border-slate-200 dark:border-slate-800'
              }`}>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">Business Plan</h4>
                  <div className="text-xl font-extrabold text-slate-900 dark:text-white mt-1">
                    {formatCurrency(platformRules.providerSubscriptions.business)} <span className="text-xs font-normal text-slate-400">/mo</span>
                  </div>
                  <ul className="text-xs text-slate-600 dark:text-slate-400 space-y-1.5 mt-3">
                    <li>• Unlimited services</li>
                    <li>• Featured top placement</li>
                    <li>• Multi-technician dispatch</li>
                    <li>• Priority phone support</li>
                  </ul>
                </div>
                <Button
                  size="sm"
                  variant={currentPlan === 'business' ? 'primary' : 'outline'}
                  onClick={() => handleUpgradePlan('business')}
                  disabled={currentPlan === 'business'}
                >
                  {currentPlan === 'business' ? 'Current Plan' : 'Upgrade to Business'}
                </Button>
              </div>
            </div>
          </div>

          {/* ServiceHub Receipts Table */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-xs">
            <div className="p-5 border-b border-slate-100 dark:border-slate-800">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                Platform Billing Invoices & Receipts
              </h2>
              <p className="text-xs text-slate-500">
                Official receipts for subscriptions, featured listings, and platform services.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="table-modern w-full text-xs text-left">
                <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 uppercase tracking-wider font-semibold">
                  <tr>
                    <th scope="col" className="py-3 px-4">Date</th>
                    <th scope="col" className="py-3 px-4">Description</th>
                    <th scope="col" className="py-3 px-4">Reference</th>
                    <th scope="col" className="py-3 px-4">Payment Method</th>
                    <th scope="col" className="py-3 px-4 text-right">Fee (ETB)</th>
                    <th scope="col" className="py-3 px-4 text-center">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {platformTransactions.map(tx => (
                    <tr key={tx.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                      <td className="py-3.5 px-4 text-slate-500">{tx.date}</td>
                      <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-white">{tx.description}</td>
                      <td className="py-3.5 px-4 font-mono text-slate-400">{tx.reference}</td>
                      <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300">{tx.method}</td>
                      <td className="py-3.5 px-4 text-right font-black text-slate-900 dark:text-white tabular-nums">
                        {formatCurrency(tx.amount)}
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400">
                          {tx.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
