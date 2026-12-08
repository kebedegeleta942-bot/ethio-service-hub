import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';
import { useToast } from '../../context/ToastContext';
import { Button } from '../../components/common/Button';
import { Select } from '../../components/common/Select';
import { Language } from '../../types';

export const ProviderSettingsPage: React.FC = () => {
  const { language, setLanguage } = useLanguage();
  const { theme, setTheme } = useTheme();
  const { addToast } = useToast();

  const [acceptingRequests, setAcceptingRequests] = useState(true);
  const [instantSms, setInstantSms] = useState(true);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    addToast('Provider settings updated successfully.', 'success');
  };

  return (
    <div className="space-y-6 text-left max-w-2xl">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Provider Settings
        </h1>
        <p className="text-xs sm:text-sm text-slate-500">
          Manage job availability, dispatch alerts, and language preferences.
        </p>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
        <form onSubmit={handleSave} className="space-y-6">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-2">
              Marketplace Dispatch Availability
            </h3>
            <label className="flex items-center gap-3 p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/40 cursor-pointer">
              <input
                type="checkbox"
                checked={acceptingRequests}
                onChange={e => setAcceptingRequests(e.target.checked)}
                className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500"
              />
              <div>
                <span className="text-xs font-bold text-slate-900 dark:text-white block">
                  Active & Accepting New Service Requests in Adama
                </span>
                <span className="text-[11px] text-slate-400">
                  When enabled, your profile appears in search results and clients can submit requests.
                </span>
              </div>
            </label>
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-2">
              Preferred Language
            </h3>
            <Select
              value={language}
              onChange={e => setLanguage(e.target.value as Language)}
              options={[
                { value: 'en', label: 'English' },
                { value: 'om', label: 'Afaan Oromoo' },
                { value: 'am', label: 'አማርኛ (Amharic)' }
              ]}
            />
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Instant Dispatch Alerts
            </h3>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={instantSms}
                onChange={e => setInstantSms(e.target.checked)}
                className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500"
              />
              <span className="text-xs text-slate-700 dark:text-slate-300 font-medium">
                Send instant SMS alert to mobile upon receiving a new client request
              </span>
            </label>
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end">
            <Button type="submit" variant="primary">
              Save Settings
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
