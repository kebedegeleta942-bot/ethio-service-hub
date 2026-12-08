import React, { useState } from 'react';
import { useToast } from '../../context/ToastContext';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';
import { Select } from '../../components/common/Select';

export const AdminSettingsPage: React.FC = () => {
  const { addToast } = useToast();
  const [platformCommission, setPlatformCommission] = useState('0');
  const [currencySymbol, setCurrencySymbol] = useState('ETB');
  const [defaultCity, setDefaultCity] = useState('Adama');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    addToast('Platform global configurations saved.', 'success');
  };

  return (
    <div className="space-y-6 text-left max-w-2xl">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Platform Global Settings
        </h1>
        <p className="text-xs sm:text-sm text-slate-500">
          Configure marketplace fees, default dispatch city, and regulatory defaults.
        </p>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
        <form onSubmit={handleSave} className="space-y-4">
          <Input
            type="number"
            label="Platform Commission Fee (%)"
            value={platformCommission}
            onChange={e => setPlatformCommission(e.target.value)}
            helperText="Currently 0% promotional launch rate for providers in Adama."
          />

          <Select
            label="Primary Base Operating Hub"
            value={defaultCity}
            onChange={e => setDefaultCity(e.target.value)}
            options={[
              { value: 'Adama', label: 'Adama (Regional Launch Headquarters)' },
              { value: 'Addis Ababa', label: 'Addis Ababa' },
              { value: 'Bishoftu', label: 'Bishoftu' }
            ]}
          />

          <Input
            label="Marketplace Base Currency"
            value={currencySymbol}
            onChange={e => setCurrencySymbol(e.target.value)}
            disabled
            helperText="Strictly Ethiopian Birr (ETB) for domestic trades."
          />

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end">
            <Button type="submit" variant="primary">
              Save Platform Settings
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
