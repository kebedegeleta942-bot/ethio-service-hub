import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { useLanguage } from '../../context/LanguageContext';
import { useToast } from '../../context/ToastContext';
import { ProviderServiceItem, PricingUnit } from '../../types';
import { Modal } from '../../components/common/Modal';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';
import { 
  Search, 
  CheckCircle2, 
  XCircle, 
  AlertCircle, 
  Sliders, 
  ShieldCheck, 
  Eye, 
  Clock, 
  MapPin, 
  DollarSign,
  HelpCircle,
  Sparkles,
  Info
} from 'lucide-react';

export const AdminServicesPage: React.FC = () => {
  const { 
    providers, 
    platformRules, 
    updatePlatformRules, 
    approveProviderService, 
    rejectProviderService, 
    suspendProviderService 
  } = useData();
  const { formatCurrency } = useLanguage();
  const { addToast } = useToast();

  const [activeTab, setActiveTab] = useState<'moderation' | 'rules'>('moderation');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'PENDING_APPROVAL' | 'APPROVED' | 'REJECTED' | 'SUSPENDED'>('ALL');

  // Detail Modal state
  const [viewService, setViewService] = useState<{ service: ProviderServiceItem; providerName: string; providerCity: string; providerId: string } | null>(null);

  // Reject Modal state
  const [rejectModalOpen, setRejectModalOpen] = useState(false);
  const [rejectTarget, setRejectTarget] = useState<{ providerId: string; serviceId: string; name: string } | null>(null);
  const [rejectionReason, setRejectionReason] = useState('');

  // Platform Rules form state
  const [rulesState, setRulesState] = useState(platformRules);

  // Flatten all services from all providers
  const allServices = providers.flatMap(p =>
    p.services.map(s => ({
      service: s,
      providerId: p.id,
      providerName: p.businessName,
      providerCity: p.city
    }))
  );

  const filtered = allServices.filter(item => {
    const s = item.service;
    const matchesSearch = 
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      item.providerName.toLowerCase().includes(search.toLowerCase()) ||
      s.category.toLowerCase().includes(search.toLowerCase());

    const currentStatus = s.status || 'APPROVED';
    const matchesStatus = statusFilter === 'ALL' || currentStatus === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const pendingCount = allServices.filter(i => (i.service.status || 'APPROVED') === 'PENDING_APPROVAL').length;

  const handleApprove = (providerId: string, serviceId: string) => {
    approveProviderService(providerId, serviceId);
    addToast('Service approved and published to public catalog!', 'success');
    if (viewService) setViewService(null);
  };

  const handleOpenReject = (providerId: string, serviceId: string, name: string) => {
    setRejectTarget({ providerId, serviceId, name });
    setRejectionReason('Please provide more specific estimated price details or clarify requirements.');
    setRejectModalOpen(true);
  };

  const handleConfirmReject = () => {
    if (!rejectTarget) return;
    rejectProviderService(rejectTarget.providerId, rejectTarget.serviceId, rejectionReason);
    addToast('Service marked as rejected with feedback.', 'info');
    setRejectModalOpen(false);
    if (viewService) setViewService(null);
  };

  const handleSuspend = (providerId: string, serviceId: string) => {
    suspendProviderService(providerId, serviceId);
    addToast('Service listing suspended.', 'info');
    if (viewService) setViewService(null);
  };

  const handleSaveRules = (e: React.FormEvent) => {
    e.preventDefault();
    updatePlatformRules(rulesState);
    addToast('Platform rules and price controls updated successfully!', 'success');
  };

  const togglePricingUnit = (unit: PricingUnit) => {
    setRulesState(prev => {
      const exists = prev.allowedPricingUnits.includes(unit);
      return {
        ...prev,
        allowedPricingUnits: exists
          ? prev.allowedPricingUnits.filter(u => u !== unit)
          : [...prev.allowedPricingUnits, unit]
      };
    });
  };

  const pricingUnitLabels: Record<PricingUnit, string> = {
    per_job: 'Per Job / Project',
    per_hour: 'Per Hour',
    per_sqm: 'Per m²',
    per_day: 'Per Day',
    per_point: 'Per Point / Outlet',
    assessment_based: 'Assessment Based'
  };

  return (
    <div className="space-y-6 text-left">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Platform Services & Rule Controls
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Moderate provider service offerings and enforce platform pricing rules, units, and subscription rates.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
          <button
            onClick={() => setActiveTab('moderation')}
            className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'moderation'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <span>Service Moderation</span>
            {pendingCount > 0 && (
              <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-amber-500 text-white font-extrabold">
                {pendingCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('rules')}
            className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'rules'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Sliders className="w-3.5 h-3.5" />
            <span>Platform Rules</span>
          </button>
        </div>
      </div>

      {activeTab === 'moderation' ? (
        <div className="space-y-4">
          {/* Filters & Search */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="w-full sm:w-80 flex items-center gap-2 px-3 py-2 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <Search className="w-4 h-4 text-slate-400 shrink-0" />
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search service, provider, or category..."
                className="w-full text-xs bg-transparent focus:outline-none text-slate-900 dark:text-white"
              />
            </div>

            {/* Status Tabs */}
            <div className="flex items-center gap-1 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
              {[
                { id: 'ALL', label: `All (${allServices.length})` },
                { id: 'PENDING_APPROVAL', label: `Pending (${pendingCount})` },
                { id: 'APPROVED', label: 'Approved' },
                { id: 'REJECTED', label: 'Needs Revision' },
                { id: 'SUSPENDED', label: 'Suspended' }
              ].map(st => (
                <button
                  key={st.id}
                  onClick={() => setStatusFilter(st.id as any)}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                    statusFilter === st.id
                      ? 'bg-emerald-700 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {st.label}
                </button>
              ))}
            </div>
          </div>

          {/* Table */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="table-modern w-full text-xs text-left">
                <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 uppercase tracking-wider font-semibold">
                  <tr>
                    <th scope="col" className="py-3 px-4">Service & Type</th>
                    <th scope="col" className="py-3 px-4">Provider</th>
                    <th scope="col" className="py-3 px-4">Estimated Range (ETB)</th>
                    <th scope="col" className="py-3 px-4">Unit / Terms</th>
                    <th scope="col" className="py-3 px-4 text-center">Status</th>
                    <th scope="col" className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {filtered.map(item => {
                    const s = item.service;
                    const stStatus = s.status || 'APPROVED';
                    const minEst = s.minPrice || s.startingPrice;
                    const maxEst = s.maxPrice || s.startingPrice * 2;

                    return (
                      <tr key={s.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                        <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-white">
                          <div className="flex items-center gap-1.5">
                            <span>{s.name}</span>
                          </div>
                          <div className="flex items-center gap-2 text-[11px] font-normal text-slate-500 mt-0.5">
                            <span className="capitalize">{s.category.replace('-', ' ')}</span>
                            {s.serviceTypeName && (
                              <>
                                <span>·</span>
                                <span className="text-emerald-700 dark:text-emerald-400 font-semibold">{s.serviceTypeName}</span>
                              </>
                            )}
                          </div>
                        </td>

                        <td className="py-3.5 px-4 text-slate-700 dark:text-slate-300">
                          <div className="font-semibold">{item.providerName}</div>
                          <span className="text-[10px] text-slate-400">{item.providerCity}</span>
                        </td>

                        <td className="py-3.5 px-4 font-extrabold text-slate-900 dark:text-white tabular-nums">
                          <div>Estimated: {formatCurrency(minEst)} – {formatCurrency(maxEst)}</div>
                          <span className="text-[10px] font-normal text-slate-400 block">
                            Starts from {formatCurrency(s.startingPrice)}
                          </span>
                        </td>

                        <td className="py-3.5 px-4 text-slate-600 dark:text-slate-400">
                          <div className="font-medium capitalize">{s.pricingUnit ? s.pricingUnit.replace('_', ' ') : 'Per Job'}</div>
                          <span className="text-[10px] text-slate-400 block">
                            {s.isNegotiable !== false ? 'Negotiable' : 'Fixed'}
                          </span>
                        </td>

                        <td className="py-3.5 px-4 text-center">
                          {stStatus === 'APPROVED' && (
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-800">
                              Approved
                            </span>
                          )}
                          {stStatus === 'PENDING_APPROVAL' && (
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-800">
                              Pending Review
                            </span>
                          )}
                          {stStatus === 'REJECTED' && (
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-400 border border-rose-300 dark:border-rose-800">
                              Needs Revision
                            </span>
                          )}
                          {stStatus === 'SUSPENDED' && (
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                              Suspended
                            </span>
                          )}
                          {stStatus === 'DRAFT' && (
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-500">
                              Draft
                            </span>
                          )}
                        </td>

                        <td className="py-3.5 px-4 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              onClick={() => setViewService(item)}
                              className="p-1.5 text-slate-500 hover:text-emerald-600 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md cursor-pointer"
                              title="View full details"
                            >
                              <Eye className="w-4 h-4" />
                            </button>

                            {stStatus !== 'APPROVED' && (
                              <button
                                onClick={() => handleApprove(item.providerId, s.id)}
                                className="px-2 py-1 text-[11px] font-bold bg-emerald-700 hover:bg-emerald-800 text-white rounded-md cursor-pointer transition-colors"
                                title="Approve service"
                              >
                                Approve
                              </button>
                            )}

                            {stStatus !== 'REJECTED' && (
                              <button
                                onClick={() => handleOpenReject(item.providerId, s.id, s.name)}
                                className="px-2 py-1 text-[11px] font-bold border border-rose-300 dark:border-rose-800 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-md cursor-pointer transition-colors"
                                title="Request revision"
                              >
                                Reject
                              </button>
                            )}

                            {stStatus === 'APPROVED' && (
                              <button
                                onClick={() => handleSuspend(item.providerId, s.id)}
                                className="px-2 py-1 text-[11px] font-semibold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 cursor-pointer"
                                title="Suspend listing"
                              >
                                Suspend
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        /* Tab 2: PLATFORM RULES & PRICE CONTROLS */
        <form onSubmit={handleSaveRules} className="space-y-6 text-left max-w-4xl">
          <div className="p-4 bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 rounded-2xl flex items-start gap-3">
            <Info className="w-5 h-5 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
            <div className="text-xs space-y-1 text-slate-700 dark:text-slate-300">
              <p className="font-bold text-emerald-950 dark:text-emerald-200 text-sm">
                Administrative Rule Separation Constitution
              </p>
              <p>
                Platform administrators control <strong>platform boundaries and rules</strong> (allowed pricing units, min/max estimate boundaries, subscription tiers, boost fees), while <strong>providers control their own estimated prices</strong> within these bounds.
              </p>
            </div>
          </div>

          {/* Rule Section 1: Service Approval & Price Ranges */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Service Listing & Estimate Boundaries
            </h3>

            <div className="space-y-3">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rulesState.requireServiceApproval}
                  onChange={e => setRulesState({ ...rulesState, requireServiceApproval: e.target.checked })}
                  className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 border-slate-300"
                />
                <div>
                  <span className="text-xs font-bold text-slate-900 dark:text-white block">
                    Require Admin Approval for Provider Services
                  </span>
                  <span className="text-[11px] text-slate-500">
                    When enabled, newly created or edited services enter 'PENDING_APPROVAL' state until reviewed by an admin.
                  </span>
                </div>
              </label>

              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rulesState.allowPriceRanges}
                  onChange={e => setRulesState({ ...rulesState, allowPriceRanges: e.target.checked })}
                  className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 border-slate-300"
                />
                <div>
                  <span className="text-xs font-bold text-slate-900 dark:text-white block">
                    Allow Providers to Set Price Ranges (Min – Max Estimates)
                  </span>
                  <span className="text-[11px] text-slate-500">
                    Provides flexibility to show realistic estimated bandwidths (e.g. ETB 500 – 1,500) to clients.
                  </span>
                </div>
              </label>

              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rulesState.allowNegotiable}
                  onChange={e => setRulesState({ ...rulesState, allowNegotiable: e.target.checked })}
                  className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 border-slate-300"
                />
                <div>
                  <span className="text-xs font-bold text-slate-900 dark:text-white block">
                    Allow Negotiable Pricing Flag
                  </span>
                  <span className="text-[11px] text-slate-500">
                    Permit providers to mark services as "Negotiable upon on-site assessment".
                  </span>
                </div>
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-slate-100 dark:border-slate-800">
              <Input
                type="number"
                label="Minimum Allowed Estimate Limit (ETB)"
                value={rulesState.minAllowedEstimate.toString()}
                onChange={e => setRulesState({ ...rulesState, minAllowedEstimate: Number(e.target.value) || 0 })}
                helperText="Prevents spam or artificially low dummy listings."
              />

              <Input
                type="number"
                label="Maximum Allowed Estimate Limit (ETB)"
                value={rulesState.maxAllowedEstimate.toString()}
                onChange={e => setRulesState({ ...rulesState, maxAllowedEstimate: Number(e.target.value) || 0 })}
                helperText="Upper limit for individual standard service estimates."
              />
            </div>
          </div>

          {/* Rule Section 2: Allowed Pricing Units */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Permitted Pricing Units
            </h3>
            <p className="text-xs text-slate-500">
              Select which pricing units providers can choose when configuring their service offerings.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {(Object.keys(pricingUnitLabels) as PricingUnit[]).map(unit => {
                const checked = rulesState.allowedPricingUnits.includes(unit);
                return (
                  <label
                    key={unit}
                    className={`p-3 rounded-xl border flex items-center gap-2.5 cursor-pointer transition-colors ${
                      checked
                        ? 'border-emerald-600 bg-emerald-50/50 dark:bg-emerald-950/20 text-emerald-950 dark:text-emerald-200'
                        : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => togglePricingUnit(unit)}
                      className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 border-slate-300"
                    />
                    <span className="text-xs font-bold">{pricingUnitLabels[unit]}</span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Rule Section 3: Platform Fees & Subscriptions */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                ServiceHub Platform Fees & Provider Subscriptions
              </h3>
              <p className="text-xs text-slate-500">
                These are actual ServiceHub platform financial transactions, separate from direct client-to-provider job payments.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Input
                type="number"
                label="Free Plan Monthly Fee (ETB)"
                value={rulesState.providerSubscriptions.free.toString()}
                disabled
              />

              <Input
                type="number"
                label="Pro Plan Monthly Fee (ETB)"
                value={rulesState.providerSubscriptions.pro.toString()}
                onChange={e => setRulesState({
                  ...rulesState,
                  providerSubscriptions: {
                    ...rulesState.providerSubscriptions,
                    pro: Number(e.target.value) || 0
                  }
                })}
              />

              <Input
                type="number"
                label="Business Plan Monthly Fee (ETB)"
                value={rulesState.providerSubscriptions.business.toString()}
                onChange={e => setRulesState({
                  ...rulesState,
                  providerSubscriptions: {
                    ...rulesState.providerSubscriptions,
                    business: Number(e.target.value) || 0
                  }
                })}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <Input
                type="number"
                label="Featured Listing Weekly Fee (ETB)"
                value={rulesState.featuredListingFeeWeekly.toString()}
                onChange={e => setRulesState({ ...rulesState, featuredListingFeeWeekly: Number(e.target.value) || 0 })}
                helperText="Fee charged to display provider in Top Featured section for 7 days."
              />

              <Input
                type="number"
                label="Search Boost 3-Days Fee (ETB)"
                value={rulesState.searchBoostFee3Days.toString()}
                onChange={e => setRulesState({ ...rulesState, searchBoostFee3Days: Number(e.target.value) || 0 })}
                helperText="Priority placement in local search queries for 3 days."
              />
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <Button variant="primary" type="submit">
              Save Platform Rule Controls
            </Button>
          </div>
        </form>
      )}

      {/* View Service Details Modal */}
      {viewService && (
        <Modal
          isOpen={!!viewService}
          onClose={() => setViewService(null)}
          title={viewService.service.name}
          description={`Offered by ${viewService.providerName} in ${viewService.providerCity}`}
          maxWidth="md"
        >
          <div className="space-y-4 text-left text-xs">
            <div className="p-3 bg-slate-50 dark:bg-slate-800/70 rounded-xl space-y-1.5">
              <div className="flex justify-between">
                <span className="text-slate-500">Category / Type:</span>
                <span className="font-bold text-slate-900 dark:text-white capitalize">
                  {viewService.service.category.replace('-', ' ')} {viewService.service.serviceTypeName ? `(${viewService.service.serviceTypeName})` : ''}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Estimated Price Range:</span>
                <span className="font-extrabold text-slate-900 dark:text-white tabular-nums">
                  {formatCurrency(viewService.service.minPrice || viewService.service.startingPrice)} – {formatCurrency(viewService.service.maxPrice || viewService.service.startingPrice * 2)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Pricing Basis:</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">
                  {viewService.service.pricingUnit ? pricingUnitLabels[viewService.service.pricingUnit] : 'Per Job'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Negotiable:</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">
                  {viewService.service.isNegotiable !== false ? 'Yes (Final upon assessment)' : 'No'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Estimated Duration:</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">
                  {viewService.service.estimatedDuration}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Service Area:</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">
                  {viewService.service.serviceArea || viewService.providerCity}
                </span>
              </div>
            </div>

            <div>
              <span className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Scope & Description:</span>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed bg-slate-50 dark:bg-slate-800/40 p-3 rounded-lg">
                {viewService.service.description}
              </p>
            </div>

            {viewService.service.requirements && (
              <div>
                <span className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Customer Requirements:</span>
                <p className="text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/40 p-2.5 rounded-lg">
                  {viewService.service.requirements}
                </p>
              </div>
            )}

            {viewService.service.notes && (
              <div>
                <span className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Provider Notes:</span>
                <p className="text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/40 p-2.5 rounded-lg">
                  {viewService.service.notes}
                </p>
              </div>
            )}

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-2">
              <Button variant="outline" onClick={() => setViewService(null)}>
                Close
              </Button>
              <Button
                variant="primary"
                onClick={() => handleApprove(viewService.providerId, viewService.service.id)}
              >
                Approve Service
              </Button>
            </div>
          </div>
        </Modal>
      )}

      {/* Reject Modal */}
      {rejectTarget && (
        <Modal
          isOpen={rejectModalOpen}
          onClose={() => setRejectModalOpen(false)}
          title="Request Revision / Reject Service"
          description={`Provide actionable guidance to ${rejectTarget.name}`}
        >
          <div className="space-y-4 text-left">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Reason for Rejection / Revision Note
              </label>
              <textarea
                rows={3}
                value={rejectionReason}
                onChange={e => setRejectionReason(e.target.value)}
                className="w-full text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white p-3 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <Button variant="outline" onClick={() => setRejectModalOpen(false)}>
                Cancel
              </Button>
              <Button variant="danger" onClick={handleConfirmReject}>
                Confirm Rejection
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
