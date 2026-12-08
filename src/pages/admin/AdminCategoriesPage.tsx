import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { ServiceCategory, ServiceType } from '../../types';
import { Modal } from '../../components/common/Modal';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';
import { Select } from '../../components/common/Select';
import {
  Plus,
  Edit2,
  Trash2,
  Layers,
  ChevronDown,
  ChevronUp,
  MoveUp,
  MoveDown,
  Check,
  X,
  Tag,
  CheckCircle2,
  XCircle,
  HelpCircle
} from 'lucide-react';

export const AdminCategoriesPage: React.FC = () => {
  const {
    categories,
    serviceTypes,
    addCategory,
    updateCategory,
    reorderCategories,
    addServiceType,
    updateServiceType,
    deleteServiceType
  } = useData();
  const { addToast } = useToast();

  const [catModalOpen, setCatModalOpen] = useState(false);
  const [editingCatId, setEditingCatId] = useState<string | null>(null);
  const [expandedCatId, setExpandedCatId] = useState<string | null>(categories[0]?.id || null);

  // Category form state
  const [name, setName] = useState('');
  const [nameAm, setNameAm] = useState('');
  const [nameOm, setNameOm] = useState('');
  const [slug, setSlug] = useState('');
  const [description, setDescription] = useState('');
  const [icon, setIcon] = useState('Wrench');

  // Service Type Modal state
  const [typeModalOpen, setTypeModalOpen] = useState(false);
  const [editingTypeId, setEditingTypeId] = useState<string | null>(null);
  const [typeCatId, setTypeCatId] = useState('');
  const [typeName, setTypeName] = useState('');
  const [typeNameAm, setTypeNameAm] = useState('');
  const [typeNameOm, setTypeNameOm] = useState('');
  const [typeDescription, setTypeDescription] = useState('');
  const [typeEstRange, setTypeEstRange] = useState('ETB 500 – 1,500');
  const [typeUnit, setTypeUnit] = useState('per_job');

  const handleOpenAddCat = () => {
    setEditingCatId(null);
    setName('');
    setNameAm('');
    setNameOm('');
    setSlug('');
    setDescription('');
    setIcon('Wrench');
    setCatModalOpen(true);
  };

  const handleOpenEditCat = (cat: ServiceCategory) => {
    setEditingCatId(cat.id);
    setName(cat.name);
    setNameAm(cat.nameAm);
    setNameOm(cat.nameOm);
    setSlug(cat.slug);
    setDescription(cat.description);
    setIcon(cat.icon);
    setCatModalOpen(true);
  };

  const handleSaveCat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    if (editingCatId) {
      updateCategory(editingCatId, {
        name,
        nameAm,
        nameOm,
        slug: slug || name.toLowerCase().replace(/\s+/g, '-'),
        description,
        icon
      });
      addToast('Category updated successfully!', 'success');
    } else {
      addCategory({
        name,
        nameAm: nameAm || name,
        nameOm: nameOm || name,
        slug: slug || name.toLowerCase().replace(/\s+/g, '-'),
        description,
        icon,
        active: true,
        order: categories.length + 1
      });
      addToast('New service category added to platform catalog!', 'success');
    }
    setCatModalOpen(false);
  };

  const handleToggleCatActive = (cat: ServiceCategory) => {
    const next = cat.active === false ? true : false;
    updateCategory(cat.id, { active: next });
    addToast(`Category ${next ? 'enabled' : 'disabled'}.`, 'info');
  };

  const handleMoveCat = (index: number, direction: 'up' | 'down') => {
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= categories.length) return;
    const newArr = [...categories];
    const temp = newArr[index];
    newArr[index] = newArr[targetIndex];
    newArr[targetIndex] = temp;
    reorderCategories(newArr);
    addToast('Category reordered.', 'success');
  };

  // Service Type handlers
  const handleOpenAddType = (catId: string) => {
    setEditingTypeId(null);
    setTypeCatId(catId);
    setTypeName('');
    setTypeNameAm('');
    setTypeNameOm('');
    setTypeDescription('');
    setTypeEstRange('ETB 500 – 1,500');
    setTypeUnit('per_job');
    setTypeModalOpen(true);
  };

  const handleOpenEditType = (st: ServiceType) => {
    setEditingTypeId(st.id);
    setTypeCatId(st.categoryId);
    setTypeName(st.name);
    setTypeNameAm(st.nameAm || '');
    setTypeNameOm(st.nameOm || '');
    setTypeDescription(st.description);
    setTypeEstRange(st.estimatedPriceRange || 'ETB 500 – 1,500');
    setTypeUnit(st.suggestedPricingUnit || 'per_job');
    setTypeModalOpen(true);
  };

  const handleSaveType = (e: React.FormEvent) => {
    e.preventDefault();
    if (!typeName.trim() || !typeCatId) return;

    if (editingTypeId) {
      updateServiceType(editingTypeId, {
        categoryId: typeCatId,
        name: typeName,
        nameAm: typeNameAm,
        nameOm: typeNameOm,
        description: typeDescription,
        estimatedPriceRange: typeEstRange,
        suggestedPricingUnit: typeUnit
      });
      addToast('Service type updated!', 'success');
    } else {
      addServiceType({
        categoryId: typeCatId,
        name: typeName,
        nameAm: typeNameAm,
        nameOm: typeNameOm,
        description: typeDescription,
        active: true,
        estimatedPriceRange: typeEstRange,
        suggestedPricingUnit: typeUnit
      });
      addToast('New service type registered under category!', 'success');
    }
    setTypeModalOpen(false);
  };

  const handleToggleTypeActive = (st: ServiceType) => {
    updateServiceType(st.id, { active: !st.active });
    addToast(`Service type ${!st.active ? 'enabled' : 'disabled'}.`, 'info');
  };

  const handleDeleteType = (id: string) => {
    if (confirm('Delete this service type?')) {
      deleteServiceType(id);
      addToast('Service type removed.', 'info');
    }
  };

  return (
    <div className="space-y-6 text-left">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Service Categories & Types
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Configure system service taxonomy, assign specialized service types, and govern regional pricing units.
          </p>
        </div>

        <Button
          variant="primary"
          onClick={handleOpenAddCat}
          leftIcon={<Plus className="w-4 h-4" />}
        >
          Add Category
        </Button>
      </div>

      {/* Category List with Hierarchical Service Types */}
      <div className="space-y-4">
        {categories.map((cat, index) => {
          const typesForCat = serviceTypes.filter(st => st.categoryId === cat.id);
          const isExpanded = expandedCatId === cat.id;

          return (
            <div
              key={cat.id}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xs overflow-hidden"
            >
              {/* Category Row */}
              <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-50/50 dark:bg-slate-800/40">
                <div className="flex items-center gap-3">
                  <div className="flex flex-col gap-0.5">
                    <button
                      onClick={() => handleMoveCat(index, 'up')}
                      disabled={index === 0}
                      className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 disabled:opacity-30 cursor-pointer"
                      title="Move up"
                    >
                      <MoveUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleMoveCat(index, 'down')}
                      disabled={index === categories.length - 1}
                      className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 disabled:opacity-30 cursor-pointer"
                      title="Move down"
                    >
                      <MoveDown className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-base font-bold text-slate-900 dark:text-white">
                        {cat.name}
                      </h3>
                      <span className="text-xs text-slate-400">({cat.slug})</span>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        cat.active !== false
                          ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400'
                          : 'bg-slate-200 dark:bg-slate-800 text-slate-500'
                      }`}>
                        {cat.active !== false ? 'Active' : 'Disabled'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {cat.nameAm} · {cat.nameOm}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-auto">
                  <button
                    onClick={() => handleToggleCatActive(cat)}
                    className={`text-xs px-2.5 py-1 rounded-lg font-semibold cursor-pointer transition-colors ${
                      cat.active !== false
                        ? 'border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                        : 'bg-emerald-700 text-white font-bold'
                    }`}
                  >
                    {cat.active !== false ? 'Disable' : 'Enable'}
                  </button>

                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleOpenEditCat(cat)}
                    leftIcon={<Edit2 className="w-3.5 h-3.5" />}
                  >
                    Edit
                  </Button>

                  <button
                    onClick={() => setExpandedCatId(isExpanded ? null : cat.id)}
                    className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-center gap-1.5 text-xs font-semibold cursor-pointer"
                  >
                    <span>{typesForCat.length} Service Types</span>
                    {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Collapsible Service Types Section */}
              {isExpanded && (
                <div className="p-4 sm:p-5 border-t border-slate-200 dark:border-slate-800 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                        Assigned Service Types for {cat.name}
                      </h4>
                      <p className="text-[11px] text-slate-400">
                        Providers in this category select from these standardized service types when adding their offerings.
                      </p>
                    </div>

                    <Button
                      size="sm"
                      variant="primary"
                      onClick={() => handleOpenAddType(cat.id)}
                      leftIcon={<Plus className="w-3.5 h-3.5" />}
                    >
                      Add Service Type
                    </Button>
                  </div>

                  {typesForCat.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {typesForCat.map(st => (
                        <div
                          key={st.id}
                          className="bg-white dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 rounded-xl p-3.5 space-y-2 flex flex-col justify-between"
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2">
                              <h5 className="text-sm font-bold text-slate-900 dark:text-white">
                                {st.name}
                              </h5>
                              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                st.active
                                  ? 'bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400'
                                  : 'bg-slate-200 dark:bg-slate-700 text-slate-500'
                              }`}>
                                {st.active ? 'Active' : 'Disabled'}
                              </span>
                            </div>
                            <p className="text-xs text-slate-500 line-clamp-2 mt-1">
                              {st.description}
                            </p>
                            <div className="flex items-center gap-2 text-[11px] text-slate-400 mt-2 font-medium">
                              <span>Range: <strong className="text-slate-700 dark:text-slate-300">{st.estimatedPriceRange || 'Flexible'}</strong></span>
                              <span>·</span>
                              <span>Unit: <strong className="text-slate-700 dark:text-slate-300 capitalize">{st.suggestedPricingUnit?.replace('_', ' ') || 'Per Job'}</strong></span>
                            </div>
                          </div>

                          <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-700/60">
                            <button
                              onClick={() => handleToggleTypeActive(st)}
                              className="text-[11px] font-semibold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 cursor-pointer"
                            >
                              {st.active ? 'Disable Type' : 'Enable Type'}
                            </button>

                            <div className="flex items-center gap-1.5">
                              <button
                                onClick={() => handleOpenEditType(st)}
                                className="p-1.5 text-slate-500 hover:text-emerald-600 rounded-md hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer"
                                title="Edit"
                              >
                                <Edit2 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleDeleteType(st.id)}
                                className="p-1.5 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-md cursor-pointer"
                                title="Delete"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-6 bg-slate-50 dark:bg-slate-800/40 rounded-xl text-center text-xs text-slate-400">
                      No specific service types configured yet. Click "Add Service Type" to create types for {cat.name}.
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Category Modal */}
      <Modal
        isOpen={catModalOpen}
        onClose={() => setCatModalOpen(false)}
        title={editingCatId ? 'Edit Category' : 'Add New Category'}
        description="Configure taxonomy name, regional language translations, and icon."
      >
        <form onSubmit={handleSaveCat} className="space-y-4 text-left">
          <Input
            label="Category Name (English)"
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="e.g. Electrical Services"
            required
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input
              label="Amharic Translation (ስም)"
              value={nameAm}
              onChange={e => setNameAm(e.target.value)}
              placeholder="e.g. የኤሌክትሪክ አገልግሎቶች"
            />
            <Input
              label="Afaan Oromo Translation (Maqaa)"
              value={nameOm}
              onChange={e => setNameOm(e.target.value)}
              placeholder="e.g. Tajaajila Elektirikii"
            />
          </div>

          <Input
            label="Slug (URL identifier)"
            value={slug}
            onChange={e => setSlug(e.target.value)}
            placeholder="e.g. electrical"
          />

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Description
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Summary of services under this category..."
              className="w-full text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white p-3 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-2">
            <Button variant="outline" type="button" onClick={() => setCatModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              Save Category
            </Button>
          </div>
        </form>
      </Modal>

      {/* Service Type Modal */}
      <Modal
        isOpen={typeModalOpen}
        onClose={() => setTypeModalOpen(false)}
        title={editingTypeId ? 'Edit Service Type' : 'Add Service Type'}
        description="Define a standardized service type that providers can choose from."
      >
        <form onSubmit={handleSaveType} className="space-y-4 text-left">
          <Select
            label="Parent Category"
            value={typeCatId}
            onChange={e => setTypeCatId(e.target.value)}
            options={categories.map(c => ({ value: c.id, label: c.name }))}
          />

          <Input
            label="Service Type Name"
            value={typeName}
            onChange={e => setTypeName(e.target.value)}
            placeholder="e.g. Installation, Leak Repair, Battery Replacement"
            required
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input
              label="Amharic Translation"
              value={typeNameAm}
              onChange={e => setTypeNameAm(e.target.value)}
              placeholder="e.g. አዲስ ዝርጋታ"
            />
            <Input
              label="Afaan Oromo Translation"
              value={typeNameOm}
              onChange={e => setTypeNameOm(e.target.value)}
              placeholder="e.g. Dhaabuu"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Description / Standard Scope
            </label>
            <textarea
              rows={2}
              value={typeDescription}
              onChange={e => setTypeDescription(e.target.value)}
              placeholder="What this service type typically entails..."
              className="w-full text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white p-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input
              label="Benchmark Price Estimate Range"
              value={typeEstRange}
              onChange={e => setTypeEstRange(e.target.value)}
              placeholder="e.g. ETB 800 – 2,500"
            />

            <Select
              label="Suggested Pricing Unit"
              value={typeUnit}
              onChange={e => setTypeUnit(e.target.value)}
              options={[
                { value: 'per_job', label: 'Per Job' },
                { value: 'per_hour', label: 'Per Hour' },
                { value: 'per_sqm', label: 'Per m²' },
                { value: 'per_day', label: 'Per Day' },
                { value: 'per_point', label: 'Per Point / Outlet' },
                { value: 'assessment_based', label: 'Assessment Based' }
              ]}
            />
          </div>

          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-2">
            <Button variant="outline" type="button" onClick={() => setTypeModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              Save Service Type
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
