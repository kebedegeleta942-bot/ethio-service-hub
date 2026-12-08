import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';
import { Modal } from '../../components/common/Modal';
import { Plus, Trash2, Image, Upload } from 'lucide-react';

export const ProviderPortfolioPage: React.FC = () => {
  const { user } = useAuth();
  const { providers, addPortfolioItem, deletePortfolioItem } = useData();
  const { addToast } = useToast();

  const currentProvider = providers.find(p => p.userId === user?.id) || providers[0];
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form states
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState(currentProvider.category);
  const [imageUrl, setImageUrl] = useState('/src/assets/images/service_electrician_1790408472374.jpg');

  const handleAddProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    addPortfolioItem(currentProvider.id, {
      title,
      description,
      category,
      imageUrl,
      dateCompleted: 'Recently in Adama'
    });

    addToast('New showcase project added to your portfolio!', 'success');
    setIsModalOpen(false);
    setTitle('');
    setDescription('');
  };

  const handleDelete = (itemId: string) => {
    deletePortfolioItem(currentProvider.id, itemId);
    addToast('Project removed from portfolio.', 'info');
  };

  return (
    <div className="space-y-6 text-left">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Portfolio & Work Showcase
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Showcase finished jobs to prospective clients in Adama.
          </p>
        </div>

        <Button
          variant="primary"
          onClick={() => setIsModalOpen(true)}
          leftIcon={<Plus className="w-4 h-4" />}
        >
          Add Showcase Project
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {currentProvider.portfolio.map(item => (
          <div
            key={item.id}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-xs flex flex-col justify-between"
          >
            <div>
              <div className="aspect-4/3 overflow-hidden bg-slate-100 dark:bg-slate-800 relative">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-4 space-y-1">
                <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 capitalize">
                  {item.category} · {item.dateCompleted}
                </span>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">{item.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{item.description}</p>
              </div>
            </div>

            <div className="p-4 pt-0 flex justify-end">
              <button
                onClick={() => handleDelete(item.id)}
                className="text-xs font-semibold text-rose-500 hover:text-rose-700 flex items-center gap-1 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Remove</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Upload Project Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add Project to Portfolio"
        maxWidth="md"
      >
        <form onSubmit={handleAddProject} className="space-y-4 text-left">
          <Input
            label="Project Title"
            placeholder="e.g. 3-Phase Residential Wiring in Bole Sub-city"
            value={title}
            onChange={e => setTitle(e.target.value)}
            required
          />

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Project Description & Outcome
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Describe the client requirement, work steps completed, and safety compliance..."
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              required
            />
          </div>

          <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-dashed border-slate-200 dark:border-slate-700 text-center space-y-2">
            <Upload className="w-6 h-6 text-emerald-600 mx-auto" />
            <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
              Select or Simulate Photo Upload
            </p>
            <p className="text-[11px] text-slate-400">
              High-resolution photo will be attached to your Adama portfolio.
            </p>
          </div>

          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-3">
            <Button variant="outline" type="button" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              Save Project
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
