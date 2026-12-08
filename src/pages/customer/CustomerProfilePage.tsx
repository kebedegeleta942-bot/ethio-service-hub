import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';
import { Select } from '../../components/common/Select';
import { mockCities } from '../../data/mockCities';
import { User, Phone, Mail, MapPin } from 'lucide-react';

export const CustomerProfilePage: React.FC = () => {
  const { user } = useAuth();
  const { addToast } = useToast();

  const [name, setName] = useState(user?.name || 'Dawit Haile');
  const [phone, setPhone] = useState(user?.phone || '+251 91 123 4567');
  const [email, setEmail] = useState(user?.email || 'dawit.haile@gmail.com');
  const [city, setCity] = useState(user?.city || 'Adama');
  const [subCity, setSubCity] = useState(user?.subCityOrKebele || 'Bole Sub-city');
  const [isSaving, setIsSaving] = useState(false);

  const selectedCityObj = mockCities.find(c => c.name.toLowerCase() === city.toLowerCase()) || mockCities[0];

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    await new Promise(r => setTimeout(r, 400));
    setIsSaving(false);
    addToast('Profile information saved successfully.', 'success');
  };

  return (
    <div className="space-y-6 text-left max-w-2xl">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Customer Profile
        </h1>
        <p className="text-xs sm:text-sm text-slate-500">
          Update your contact details and default dispatch address in Adama.
        </p>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-4 pb-6 border-b border-slate-100 dark:border-slate-800">
          <img
            src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=256'}
            alt={user?.name || 'Customer'}
            className="w-16 h-16 rounded-full object-cover border border-emerald-500/30"
            referrerPolicy="no-referrer"
          />
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">{name}</h3>
            <p className="text-xs text-slate-500">{city} · Customer Account</p>
          </div>
        </div>

        <form onSubmit={handleSave} className="space-y-4">
          <Input
            label="Full Name"
            value={name}
            onChange={e => setName(e.target.value)}
            required
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              type="tel"
              label="Phone Number (+251)"
              value={phone}
              onChange={e => setPhone(e.target.value)}
              required
            />
            <Input
              type="email"
              label="Email Address"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Select
              label="City"
              value={city}
              onChange={e => {
                setCity(e.target.value);
                const match = mockCities.find(c => c.name.toLowerCase() === e.target.value.toLowerCase());
                if (match && match.areas.length > 0) {
                  setSubCity(match.areas[0]);
                }
              }}
              options={mockCities.map(c => ({ value: c.name, label: c.name }))}
            />

            <Select
              label="Default Area / Neighborhood"
              value={subCity}
              onChange={e => setSubCity(e.target.value)}
              options={selectedCityObj.areas.map(a => ({ value: a, label: a }))}
            />
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end">
            <Button type="submit" variant="primary" isLoading={isSaving}>
              Save Profile Changes
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
