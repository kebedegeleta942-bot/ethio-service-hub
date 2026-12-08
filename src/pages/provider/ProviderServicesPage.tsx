import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { useLanguage } from '../../context/LanguageContext';
import { useToast } from '../../context/ToastContext';
import { ProviderServiceItem, PricingUnit, ServiceApprovalStatus } from '../../types';
import { Modal } from '../../components/common/Modal';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';
import { Select } from '../../components/common/Select';
import {
  Plus,
  Edit2,
  Trash2,
  Copy,
  Eye,
  CheckCircle2,
  AlertCircle,
  Clock,
  MapPin,
  ShieldCheck,
  HelpCircle,
  Sparkles,
  Info
} from 'lucide-react';

export const ProviderServicesPage: React.FC = () => {
  const { user } = useAuth();
  const {
    providers,
    categories,
    serviceTypes,
    platformRules,
    addProviderService,
    editProviderService,
    deleteProviderService,
    duplicateProviderService
  } = useData();
  const { formatCurrency } = useLanguage();
  const { addToast } = useToast();

  const currentProvider = providers.find(p => p.userId === user?.id) || providers[0];
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isPreviewModalOpen, setIsPreviewModalOpen] = useState(false);
  const [previewService, setPreviewService] = useState<ProviderServiceItem | null>(null);
  const [editingServiceId, setEditingServiceId] = useState<string | null>(null);

  // Form state
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState(currentProvider.category);
  const [serviceTypeId, setServiceTypeId] = useState('');
  const [startingPrice, setStartingPrice] = useState('500');
  const [minPrice, setMinPrice] = useState('500');
  const [maxPrice, setMaxPrice] = useState('1500');
  const [pricingUnit, setPricingUnit] = useState<PricingUnit>('per_job');
  const [isNegotiable, setIsNegotiable] = useState(true);
  const [estimatedDuration, setEstimatedDuration] = useState('1 – 3 hours');
  const [serviceArea, setServiceArea] = useState(currentProvider.serviceAreas[0] || 'Adama');
  const [requirements, setRequirements] = useState('');
  const [notes, setNotes] = useState('');

  // Available service types for chosen category
  const availableTypes = serviceTypes.filter(st => st.categoryId === category && st.active);

  const pricingUnitLabels: Record<PricingUnit, string> = {
    per_job: 'Per Job / Project',
    per_hour: 'Per Hour',
    per_sqm: 'Per m²',
    per_day: 'Per Day',
    per_point: 'Per Point / Outlet',
    assessment_based: 'Assessment Based'
  };

  const getStatusBadge = (status?: ServiceApprovalStatus) => {
    switch (status) {
      case 'APPROVED':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">Approved</span>;
      case 'PENDING_APPROVAL':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-800">Pending Admin Approval</span>;
      case 'REJECTED':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 border border-rose-300 dark:border-rose-800">Needs Revision</span>;
      case 'SUSPENDED':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300">Suspended</span>;
      case 'DRAFT':
      default:
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">Draft</span>;
    }
  };

  const handleOpenAdd = () => {
    setEditingServiceId(null);
    setName('');
    setDescription('');
    setCategory(currentProvider.category);
    const initialTypes = serviceTypes.filter(st => st.categoryId === currentProvider.category && st.active);
    setServiceTypeId(initialTypes.length > 0 ? initialTypes[0].id : '');
    setStartingPrice('500');
    setMinPrice('500');
    setMaxPrice('1500');
    setPricingUnit('per_job');
    setIsNegotiable(true);
    setEstimatedDuration('1 – 3 hours');
    setServiceArea(currentProvider.serviceAreas[0] || 'Adama');
    setRequirements('Provide access to work area and standard power source if needed.');
    setNotes('Final price will be determined and agreed after on-site assessment.');
    setIsModalOpen(true);
  };

  const handleOpenEdit = (srv: ProviderServiceItem) => {
    setEditingServiceId(srv.id);
    setName(srv.name);
    setDescription(srv.description);
    setCategory(srv.category);
    setServiceTypeId(srv.serviceTypeId || '');
    setStartingPrice(srv.startingPrice.toString());
    setMinPrice((srv.minPrice || srv.startingPrice).toString());
    setMaxPrice((srv.maxPrice || srv.startingPrice * 2).toString());
    setPricingUnit(srv.pricingUnit || 'per_job');
    setIsNegotiable(srv.isNegotiable ?? true);
    setEstimatedDuration(srv.estimatedDuration || '1 – 3 hours');
    setServiceArea(srv.serviceArea || currentProvider.serviceAreas[0] || 'Adama');
    setRequirements(srv.requirements || '');
    setNotes(srv.notes || '');
    setIsModalOpen(true);
  };

  const handleCategoryChange = (newCat: string) => {
    setCategory(newCat);
    const matchingTypes = serviceTypes.filter(st => st.categoryId === newCat && st.active);
    if (matchingTypes.length > 0) {
      setServiceTypeId(matchingTypes[0].id);
    } else {
      setServiceTypeId('');
    }
  };

  const handleSave = (submitForApproval: boolean) => {
    if (!name.trim()) {
      addToast('Please enter a service title', 'error');
      return;
    }

    const typeObj = serviceTypes.find(st => st.id === serviceTypeId);
    const targetStatus: ServiceApprovalStatus = submitForApproval
      ? (platformRules.requireServiceApproval ? 'PENDING_APPROVAL' : 'APPROVED')
      : 'DRAFT';

    const payload = {
      name,
      description,
      category,
      serviceTypeId,
      serviceTypeName: typeObj?.name || 'General Service',
      startingPrice: Number(startingPrice) || 500,
      minPrice: Number(minPrice) || 500,
      maxPrice: Number(maxPrice) || 1500,
      pricingUnit,
      pricingType: 'range' as const,
      isNegotiable,
      estimatedDuration,
      serviceArea,
      requirements,
      notes,
      status: targetStatus,
      active: targetStatus === 'APPROVED' || targetStatus === 'PENDING_APPROVAL',
      updatedAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    };

    if (editingServiceId) {
      editProviderService(currentProvider.id, editingServiceId, payload);
      addToast(
        submitForApproval
          ? 'Service updated and submitted for approval!'
          : 'Service draft saved successfully!',
        'success'
      );
    } else {
      addProviderService(currentProvider.id, payload);
      addToast(
        submitForApproval
          ? 'New service created and submitted for approval!'
          : 'New service created as draft!',
        'success'
      );
    }
    setIsModalOpen(false);
  };

  const handleDelete = (serviceId: string) => {
    if (confirm('Are you sure you want to remove this service from your profile?')) {
      deleteProviderService(currentProvider.id, serviceId);
      addToast('Service deleted from catalog.', 'info');
    }
  };

  const handleDuplicate = (serviceId: string) => {
    duplicateProviderService(currentProvider.id, serviceId);
    addToast('Service duplicated as draft! You can now adjust its rates and details.', 'success');
  };

  const handleToggleActive = (srv: ProviderServiceItem) => {
    editProviderService(currentProvider.id, srv.id, { active: !srv.active });
    addToast(`Service listing ${!srv.active ? 'enabled' : 'disabled'}.`, 'info');
  };

  const handleOpenPreview = (srv: ProviderServiceItem) => {
    setPreviewService(srv);
    setIsPreviewModalOpen(true);
  };

  return (
    <div className="space-y-6 text-left">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Service Catalog & Rate Estimates
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Define your service offerings, estimated price ranges, pricing units, and job requirements.
          </p>
        </div>

        <Button
          variant="primary"
          onClick={handleOpenAdd}
          leftIcon={<Plus className="w-4 h-4" />}
        >
          Add Service Offering
        </Button>
      </div>

      {/* Prominent Business Rule Banner (Estimates vs Actual Payments) */}
      <div className="bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/60 rounded-2xl p-4 flex items-start gap-3.5">
        <Info className="w-5 h-5 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
        <div className="text-xs space-y-1 text-slate-700 dark:text-slate-300 leading-relaxed">
          <p className="font-bold text-emerald-900 dark:text-emerald-300 text-sm">
            Important: Service Prices Are Estimates Only
          </p>
          <p>
            When customers view your services, they see your <strong>starting from</strong> or <strong>estimated price range</strong>. The final service price is negotiated and agreed directly between you and the customer following on-site assessment.
          </p>
          <p className="text-slate-500 dark:text-slate-400 text-[11px]">
            • All completed job payments are settled manually (Cash, Telebirr direct, or CBE Birr direct). Ethio ServiceHub does not charge commissions on client service earnings.
          </p>
        </div>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {currentProvider.services.map(srv => {
          const minEst = srv.minPrice || srv.startingPrice;
          const maxEst = srv.maxPrice || srv.startingPrice * 2;
          const unitLabel = srv.pricingUnit ? pricingUnitLabels[srv.pricingUnit] : 'Per Job';

          return (
            <div
              key={srv.id}
              className={`bg-white dark:bg-slate-900 border rounded-2xl p-5 shadow-xs space-y-4 flex flex-col justify-between transition-all ${
                srv.active
                  ? 'border-slate-200 dark:border-slate-800 hover:border-emerald-500/30'
                  : 'border-slate-200/60 dark:border-slate-800/50 opacity-75 bg-slate-50/50 dark:bg-slate-900/50'
              }`}
            >
              <div className="space-y-3">
                {/* Header: Title, Category, Status */}
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-base font-bold text-slate-900 dark:text-white">
                        {srv.name}
                      </h3>
                      {getStatusBadge(srv.status)}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 flex-wrap">
                      <span className="capitalize font-semibold text-emerald-700 dark:text-emerald-400">
                        {srv.category.replace('-', ' ')}
                      </span>
                      {srv.serviceTypeName && (
                        <>
                          <span>·</span>
                          <span className="text-slate-600 dark:text-slate-300 font-medium">
                            Type: {srv.serviceTypeName}
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  <button
                    onClick={() => handleToggleActive(srv)}
                    className={`text-xs px-2.5 py-1 rounded-full font-bold cursor-pointer transition-colors ${
                      srv.active
                        ? 'bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-100'
                        : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-300'
                    }`}
                  >
                    {srv.active ? 'Enabled' : 'Disabled'}
                  </button>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
                  {srv.description}
                </p>

                {/* Estimate Box (Anti-Slop, explicitly labelled) */}
                <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl space-y-1.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 font-medium">Estimated Price Range:</span>
                    <span className="font-extrabold text-slate-900 dark:text-white tabular-nums">
                      {formatCurrency(minEst)} – {formatCurrency(maxEst)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-slate-500 text-[11px]">
                    <span>Pricing Basis:</span>
                    <span className="font-semibold text-slate-700 dark:text-slate-300">{unitLabel}</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-500 text-[11px]">
                    <span>Negotiable:</span>
                    <span className="font-semibold text-slate-700 dark:text-slate-300">
                      {srv.isNegotiable !== false ? 'Yes (Final upon assessment)' : 'Fixed estimate'}
                    </span>
                  </div>
                </div>

                {/* Metadata & Requirements */}
                <div className="grid grid-cols-2 gap-2 text-slate-500 text-xs pt-1">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="truncate">{srv.estimatedDuration}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="truncate">{srv.serviceArea || currentProvider.city}</span>
                  </div>
                </div>

                {srv.rejectionReason && (
                  <div className="p-2.5 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/50 rounded-lg text-xs text-rose-700 dark:text-rose-300 space-y-1">
                    <span className="font-bold flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" /> Admin Feedback:
                    </span>
                    <p>{srv.rejectionReason}</p>
                  </div>
                )}
              </div>

              {/* Action Toolbar */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleOpenPreview(srv)}
                    className="p-1.5 text-slate-500 hover:text-emerald-600 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors cursor-pointer text-xs flex items-center gap-1 font-semibold"
                    title="Preview customer card"
                  >
                    <Eye className="w-4 h-4" />
                    <span className="hidden sm:inline">Preview</span>
                  </button>
                  <button
                    onClick={() => handleDuplicate(srv.id)}
                    className="p-1.5 text-slate-500 hover:text-blue-600 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors cursor-pointer text-xs flex items-center gap-1 font-semibold"
                    title="Duplicate service"
                  >
                    <Copy className="w-4 h-4" />
                    <span className="hidden sm:inline">Duplicate</span>
                  </button>
                </div>

                <div className="flex items-center gap-1.5">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleOpenEdit(srv)}
                    leftIcon={<Edit2 className="w-3.5 h-3.5" />}
                  >
                    Edit
                  </Button>
                  <button
                    onClick={() => handleDelete(srv.id)}
                    className="p-2 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-lg transition-colors cursor-pointer"
                    title="Delete service"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add / Edit Service Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingServiceId ? 'Edit Service Offering' : 'Add New Service Offering'}
        description="Provide comprehensive service details, transparent estimated rates, and duration."
        maxWidth="lg"
      >
        <form onSubmit={e => { e.preventDefault(); handleSave(true); }} className="space-y-4 text-left">
          {/* Category & Service Type (Hierarchical) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Select
              label="Service Category"
              value={category}
              onChange={e => handleCategoryChange(e.target.value)}
              options={categories.map(c => ({ value: c.id, label: c.name }))}
            />

            <Select
              label="Service Type"
              value={serviceTypeId}
              onChange={e => setServiceTypeId(e.target.value)}
              options={
                availableTypes.length > 0
                  ? availableTypes.map(st => ({ value: st.id, label: st.name }))
                  : [{ value: '', label: 'General / Custom' }]
              }
            />
          </div>

          {/* Service Name */}
          <Input
            label="Service Title"
            placeholder="e.g. Electrical Diagnostics & Fault Repair"
            value={name}
            onChange={e => setName(e.target.value)}
            required
          />

          {/* Description */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Service Description
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Explain the scope of work, methodology, and standard procedures..."
              className="w-full text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white p-3 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              required
            />
          </div>

          {/* Estimated Pricing Controls */}
          <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl space-y-3 border border-slate-200/60 dark:border-slate-700">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-900 dark:text-white">
                Estimated Price Parameters (ETB)
              </span>
              <span className="text-[11px] text-emerald-700 dark:text-emerald-400 font-medium">
                Estimate Only — Paid directly by customer
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <Input
                type="number"
                label="Starting Price (ETB)"
                value={startingPrice}
                onChange={e => setStartingPrice(e.target.value)}
                required
              />

              <Input
                type="number"
                label="Min Estimated Price"
                value={minPrice}
                onChange={e => setMinPrice(e.target.value)}
                required
              />

              <Input
                type="number"
                label="Max Estimated Price"
                value={maxPrice}
                onChange={e => setMaxPrice(e.target.value)}
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <Select
                label="Pricing Unit"
                value={pricingUnit}
                onChange={e => setPricingUnit(e.target.value as PricingUnit)}
                options={platformRules.allowedPricingUnits.map(unit => ({
                  value: unit,
                  label: pricingUnitLabels[unit] || unit
                }))}
              />

              <div className="flex items-center gap-2 pt-6">
                <input
                  type="checkbox"
                  id="negotiable-check"
                  checked={isNegotiable}
                  onChange={e => setIsNegotiable(e.target.checked)}
                  className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 border-slate-300"
                />
                <label htmlFor="negotiable-check" className="text-xs text-slate-700 dark:text-slate-300 font-medium cursor-pointer">
                  Price is negotiable upon on-site assessment
                </label>
              </div>
            </div>
          </div>

          {/* Duration & Service Area */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input
              label="Estimated Duration"
              placeholder="e.g. 1 – 3 hours, or 1 – 2 days"
              value={estimatedDuration}
              onChange={e => setEstimatedDuration(e.target.value)}
            />

            <Input
              label="Service Area / Neighborhoods"
              placeholder="e.g. Adama, Bole, Wonji Road"
              value={serviceArea}
              onChange={e => setServiceArea(e.target.value)}
            />
          </div>

          {/* Job Requirements & Additional Notes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Client Preparation / Requirements
              </label>
              <textarea
                rows={2}
                value={requirements}
                onChange={e => setRequirements(e.target.value)}
                placeholder="e.g. Compound access, water connection..."
                className="w-full text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white p-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Additional Assessment Notes
              </label>
              <textarea
                rows={2}
                value={notes}
                onChange={e => setNotes(e.target.value)}
                placeholder="e.g. Free diagnostic for Wonji Road residents..."
                className="w-full text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white p-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>

          {/* Action buttons */}
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2 flex-wrap">
            <Button
              variant="outline"
              type="button"
              onClick={() => setIsModalOpen(false)}
            >
              Cancel
            </Button>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                type="button"
                onClick={() => handleSave(false)}
              >
                Save as Draft
              </Button>
              <Button
                variant="primary"
                type="button"
                onClick={() => handleSave(true)}
              >
                Submit for Approval
              </Button>
            </div>
          </div>
        </form>
      </Modal>

      {/* Customer Preview Modal */}
      {previewService && (
        <Modal
          isOpen={isPreviewModalOpen}
          onClose={() => setIsPreviewModalOpen(false)}
          title="Customer View Preview"
          description="This is exactly how potential clients will view this service offering in Adama."
          maxWidth="md"
        >
          <div className="space-y-4 text-left">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-xs space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {previewService.name}
                  </h3>
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-1">
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      {currentProvider.businessName}
                    </span>
                    <span>·</span>
                    <span className="text-emerald-700 dark:text-emerald-400 font-medium flex items-center gap-0.5">
                      <ShieldCheck className="w-3 h-3" /> ServiceHub Verified
                    </span>
                  </div>
                </div>

                <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400">
                  {previewService.pricingUnit ? pricingUnitLabels[previewService.pricingUnit] : 'Per Job'}
                </span>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {previewService.description}
              </p>

              {/* Estimate box */}
              <div className="p-3.5 bg-slate-50 dark:bg-slate-800/70 rounded-xl space-y-2 text-xs">
                <div>
                  <span className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider block">
                    Estimated Price
                  </span>
                  <div className="text-lg font-black text-slate-900 dark:text-white tabular-nums">
                    {formatCurrency(previewService.minPrice || previewService.startingPrice)} – {formatCurrency(previewService.maxPrice || previewService.startingPrice * 2)}
                  </div>
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1 border-t border-slate-200/50 dark:border-slate-700/50">
                  <span>{previewService.isNegotiable !== false ? '✓ Negotiable' : 'Fixed estimate'}</span>
                  <span>Final price determined after assessment</span>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-500">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  {previewService.serviceArea || currentProvider.city}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  {previewService.estimatedDuration}
                </span>
              </div>

              <div className="pt-2">
                <Button variant="primary" className="w-full" disabled>
                  Request Service
                </Button>
                <span className="text-[10px] text-slate-400 text-center block mt-1.5">
                  Payment is made directly to provider upon work completion.
                </span>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <Button variant="outline" onClick={() => setIsPreviewModalOpen(false)}>
                Close Preview
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
