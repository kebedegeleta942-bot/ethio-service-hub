import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { Globe } from 'lucide-react';
import { Language } from '../../types';

export const LanguageSelector: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const { language, setLanguage } = useLanguage();

  const languages: { code: Language; label: string; native: string }[] = [
    { code: 'en', label: 'English', native: 'English' },
    { code: 'om', label: 'Afaan Oromo', native: 'Afaan Oromoo' },
    { code: 'am', label: 'Amharic', native: 'አማርኛ' }
  ];

  return (
    <div className="relative inline-flex items-center">
      <Globe className="w-4 h-4 text-slate-500 dark:text-slate-400 mr-1.5 pointer-events-none" />
      <select
        value={language}
        onChange={e => setLanguage(e.target.value as Language)}
        aria-label="Select language"
        className="bg-transparent text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-emerald-400 focus:outline-none cursor-pointer py-1 pr-1 border-none rounded"
      >
        {languages.map(lang => (
          <option
            key={lang.code}
            value={lang.code}
            className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
          >
            {compact ? lang.code.toUpperCase() : lang.native}
          </option>
        ))}
      </select>
    </div>
  );
};
