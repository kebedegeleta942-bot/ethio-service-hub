import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';
import { Select } from '../../components/common/Select';
import { mockCities } from '../../data/mockCities';
import { ShieldCheck, MapPin, Clock, Phone, Building2 } from 'lucide-react';

export const ProviderProfilePage: React.FC = () => {
  const { user } = useAuth();
  const { providers, updateProviderProfile } = useData();
  const { addToast } = useToast();

  const currentProvider = providers.find(p => p.userId === user?.id) || providers[0];

  const [businessName, setBusinessName] = useState(currentProvider.businessName);
  const [ownerName, setOwnerName] = useState(currentProvider.ownerName);
  const [phone, setPhone] = useState(currentProvider.phone);
  const [email, setEmail] = useState(currentProvider.email);
  const [address, setAddress] = useState(currentProvider.address);
  const [workingHours, setWorkingHours] = useState(currentProvider.workingHours);
  const [bio, setBio] = useState(currentProvider.bio);
  const [about, setAbout] = useState(currentProvider.about);
  const [startingPrice, setStartingPrice] = useState(currentProvider.startingPrice.toString());
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    await new Promise(r => setTimeout(r, 400));

    updateProviderProfile(currentProvider.id, {
      businessName,
      ownerName,
      phone,
      email,
      address,
      workingHours,
      bio,
      about,
      startingPrice: Number(startingPrice) || 500
    });

    setIsSaving(false);
    addToast('Provider business profile updated successfully!', 'success');
  };

  return (
    <div className="space-y-6 text-left max-w-3xl">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Business Profile
        </h1>
        <p className="text-xs sm:text-sm text-slate-500">
          Public information seen by customers in Adama across search and marketplace listings.
        </p>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-4 pb-6 border-b border-slate-100 dark:border-slate-800">
          <img
            src={currentProvider.avatar}
            alt={currentProvider.businessName}
            className="w-16 h-16 rounded-2xl object-cover border border-amber-500/40"
            referrerPolicy="no-referrer"
          />
          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">{businessName}</h3>
              {currentProvider.isVerified && (
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
              )}
            </div>
            <p className="text-xs text-slate-500">
              {currentProvider.city} · {currentProvider.completedJobs} completed jobs
            </p>
          </div>
        </div>

        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Business Trade Name"
              value={businessName}
              onChange={e => setBusinessName(e.target.value)}
              required
            />
            <Input
              label="Proprietor / Lead Technician"
              value={ownerName}
              onChange={e => setOwnerName(e.target.value)}
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Direct Telephone"
              value={phone}
              onChange={e => setPhone(e.target.value)}
              required
            />
            <Input
              label="Business Email"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </div>

          <Input
            label="Workshop Address in Adama"
            value={address}
            onChange={e => setAddress(e.target.value)}
            required
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Working Operating Hours"
              value={workingHours}
              onChange={e => setWorkingHours(e.target.value)}
            />
            <Input
              type="number"
              label="Starting Base Rate (ETB)"
              value={startingPrice}
              onChange={e => setStartingPrice(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Short Bio (Appears on Card)
            </label>
            <textarea
              rows={2}
              value={bio}
              onChange={e => setBio(e.target.value)}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Detailed Background & Licensing
            </label>
            <textarea
              rows={4}
              value={about}
              onChange={e => setAbout(e.target.value)}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end">
            <Button type="submit" variant="primary" isLoading={isSaving}>
              Save Business Profile
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
