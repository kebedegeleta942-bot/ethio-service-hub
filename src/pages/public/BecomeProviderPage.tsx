import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';
import { Select } from '../../components/common/Select';
import {
  Briefcase,
  TrendingUp,
  ShieldCheck,
  Users,
  CheckCircle2,
  ArrowRight,
  ArrowLeft
} from 'lucide-react';
import { mockCities } from '../../data/mockCities';

export const BecomeProviderPage: React.FC = () => {
  const { register, switchRole } = useAuth();
  const { addToast } = useToast();
  const { categories } = useData();
  const navigate = useNavigate();

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Signup flow state
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('+251 9');
  const [password, setPassword] = useState('');

  const [businessName, setBusinessName] = useState('');
  const [businessType, setBusinessType] = useState<'individual' | 'registered_company'>('individual');
  const [category, setCategory] = useState('electrical');
  const [experience, setExperience] = useState('5');
  const [startingPrice, setStartingPrice] = useState('500');

  const [city, setCity] = useState('Adama');
  const [selectedAreas, setSelectedAreas] = useState<string[]>(['Bole Sub-city', 'Kebele 02 (Center)']);
  const [languages, setLanguages] = useState<string[]>(['Afaan Oromo', 'Amharic']);

  const [docType, setDocType] = useState('Trade Certificate');
  const [docNumber, setDocNumber] = useState('');
  const [bio, setBio] = useState('');

  const adamaAreas = mockCities[0].areas;

  const toggleArea = (area: string) => {
    setSelectedAreas(prev =>
      prev.includes(area) ? prev.filter(a => a !== area) : [...prev, area]
    );
  };

  const toggleLang = (lang: string) => {
    setLanguages(prev =>
      prev.includes(lang) ? prev.filter(l => l !== lang) : [...prev, lang]
    );
  };

  const handleFinalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise(r => setTimeout(r, 500));

    // Register user as provider
    await register({
      name: fullName || 'New Provider',
      email: email || `provider_${Date.now()}@example.com`,
      phone,
      role: 'provider',
      city
    });

    switchRole('provider');
    setIsSubmitting(false);
    addToast('Provider account created! Welcome to ServiceHub Adama.', 'success');
    navigate('/provider/dashboard');
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 text-left">
      {/* Intro Hero Section (Section 36) */}
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
          Partner With Us
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Grow Your Business With ServiceHub
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          Connect with households and businesses across Adama looking for certified electricians, mechanics, plumbers, carpenters, and technical experts.
        </p>
      </div>

      {/* Value Proposition Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-2">
          <TrendingUp className="w-6 h-6 text-emerald-600" />
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">Get Discovered Fast</h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            Gain immediate exposure in your neighborhood and get direct service requests from local clients in Adama.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-2">
          <ShieldCheck className="w-6 h-6 text-emerald-600" />
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">Build Your Digital Reputation</h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            Showcase your TVET trade certifications, past job photos, and gather verified customer reviews.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-2">
          <Briefcase className="w-6 h-6 text-emerald-600" />
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">Direct ETB Payments</h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            Set your own starting prices, quote fairly, and receive direct payments without commission cuts.
          </p>
        </div>
      </div>

      {/* Multi-Step Application Form (Section 37) */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-10 shadow-sm max-w-2xl mx-auto">
        {/* Step indicator */}
        <div className="flex items-center justify-between pb-6 mb-6 border-b border-slate-100 dark:border-slate-800 text-xs font-semibold">
          <span className={step >= 1 ? 'text-emerald-700 dark:text-emerald-400 font-bold' : 'text-slate-400'}>
            1. Account
          </span>
          <span className="text-slate-300 dark:text-slate-700">→</span>
          <span className={step >= 2 ? 'text-emerald-700 dark:text-emerald-400 font-bold' : 'text-slate-400'}>
            2. Business Info
          </span>
          <span className="text-slate-300 dark:text-slate-700">→</span>
          <span className={step >= 3 ? 'text-emerald-700 dark:text-emerald-400 font-bold' : 'text-slate-400'}>
            3. Locations
          </span>
          <span className="text-slate-300 dark:text-slate-700">→</span>
          <span className={step >= 4 ? 'text-emerald-700 dark:text-emerald-400 font-bold' : 'text-slate-400'}>
            4. Verification
          </span>
        </div>

        {/* STEP 1: Account Info */}
        {step === 1 && (
          <div className="space-y-4">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Step 1: Personal & Account Details
            </h2>
            <Input
              label="Your Full Name (Owner / Primary Contact)"
              placeholder="e.g. Abebe Kebede"
              value={fullName}
              onChange={e => setFullName(e.target.value)}
              required
            />
            <Input
              type="tel"
              label="Active Phone Number (for Customer Dispatches)"
              placeholder="+251 91 222 3344"
              value={phone}
              onChange={e => setPhone(e.target.value)}
              required
            />
            <Input
              type="email"
              label="Email Address"
              placeholder="abebe.trade@gmail.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
            <Input
              type="password"
              label="Choose a Password"
              placeholder="••••••••"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />

            <div className="pt-4 flex justify-end">
              <Button
                variant="primary"
                onClick={() => setStep(2)}
                rightIcon={<ArrowRight className="w-4 h-4" />}
              >
                Continue to Business Info
              </Button>
            </div>
          </div>
        )}

        {/* STEP 2: Business Info */}
        {step === 2 && (
          <div className="space-y-4">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Step 2: Business & Trade Information
            </h2>
            <Input
              label="Business Name / Brand"
              placeholder="e.g. Abebe Electrical Services"
              value={businessName}
              onChange={e => setBusinessName(e.target.value)}
              required
            />

            <Select
              label="Business Registration Type"
              value={businessType}
              onChange={e => setBusinessType(e.target.value as any)}
              options={[
                { value: 'individual', label: 'Sole Craftsman / Individual Specialist' },
                { value: 'registered_company', label: 'Registered Enterprise / Workshop LLC' }
              ]}
            />

            <Select
              label="Primary Service Category"
              value={category}
              onChange={e => setCategory(e.target.value)}
              options={categories.map(c => ({ value: c.slug, label: c.name }))}
            />

            <div className="grid grid-cols-2 gap-4">
              <Input
                type="number"
                label="Years of Experience"
                value={experience}
                onChange={e => setExperience(e.target.value)}
              />
              <Input
                type="number"
                label="Minimum Service Fee (ETB)"
                value={startingPrice}
                onChange={e => setStartingPrice(e.target.value)}
              />
            </div>

            <div className="pt-4 flex justify-between">
              <Button
                variant="outline"
                onClick={() => setStep(1)}
                leftIcon={<ArrowLeft className="w-4 h-4" />}
              >
                Back
              </Button>
              <Button
                variant="primary"
                onClick={() => setStep(3)}
                rightIcon={<ArrowRight className="w-4 h-4" />}
              >
                Continue to Locations
              </Button>
            </div>
          </div>
        )}

        {/* STEP 3: Service Areas */}
        {step === 3 && (
          <div className="space-y-4">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Step 3: Service Areas in Adama & Languages
            </h2>
            <Select
              label="Primary Operating City"
              value={city}
              onChange={e => setCity(e.target.value)}
              options={mockCities.map(c => ({ value: c.name, label: c.name }))}
            />

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                Select Neighborhoods you can service:
              </label>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {adamaAreas.map(area => (
                  <button
                    key={area}
                    type="button"
                    onClick={() => toggleArea(area)}
                    className={`p-2 rounded-lg border text-left cursor-pointer transition-colors ${
                      selectedAreas.includes(area)
                        ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 font-bold'
                        : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    ✓ {area}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                Languages Spoken:
              </label>
              <div className="flex gap-2">
                {['Afaan Oromo', 'Amharic', 'English'].map(lang => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => toggleLang(lang)}
                    className={`px-3 py-1.5 rounded-lg border text-xs font-medium cursor-pointer ${
                      languages.includes(lang)
                        ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 font-bold'
                        : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4 flex justify-between">
              <Button
                variant="outline"
                onClick={() => setStep(2)}
                leftIcon={<ArrowLeft className="w-4 h-4" />}
              >
                Back
              </Button>
              <Button
                variant="primary"
                onClick={() => setStep(4)}
                rightIcon={<ArrowRight className="w-4 h-4" />}
              >
                Continue to Verification
              </Button>
            </div>
          </div>
        )}

        {/* STEP 4: Verification & Bio */}
        {step === 4 && (
          <form onSubmit={handleFinalSubmit} className="space-y-4">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Step 4: Professional Verification & Bio
            </h2>

            <Select
              label="Verification Document Type"
              value={docType}
              onChange={e => setDocType(e.target.value)}
              options={[
                { value: 'Trade Certificate', label: 'TVET / Trade Certificate' },
                { value: 'TIN / Business License', label: 'Ministry of Trade License & TIN' },
                { value: 'National ID (Kebele / Fayda)', label: 'National Fayda Digital ID / Kebele Card' }
              ]}
            />

            <Input
              label="Document / License / TIN Number"
              placeholder="e.g. OEB-AD-TVET-2024-8891"
              value={docNumber}
              onChange={e => setDocNumber(e.target.value)}
              required
            />

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Brief Introduction & Service Bio
              </label>
              <textarea
                rows={3}
                value={bio}
                onChange={e => setBio(e.target.value)}
                placeholder="Introduce your workmanship, diagnostic approach, and guarantee to Adama customers..."
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl text-xs text-slate-500 space-y-1">
              <span className="font-bold text-slate-700 dark:text-slate-300 block">
                Verification Review Policy
              </span>
              <p>
                Our platform admin will review your credentials within 24 hours. Once verified, your profile displays the green Verified badge.
              </p>
            </div>

            <div className="pt-4 flex justify-between">
              <Button
                variant="outline"
                type="button"
                onClick={() => setStep(3)}
                leftIcon={<ArrowLeft className="w-4 h-4" />}
              >
                Back
              </Button>
              <Button
                variant="primary"
                type="submit"
                isLoading={isSubmitting}
              >
                Submit Application
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
