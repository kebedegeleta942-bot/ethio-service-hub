import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';
import { Select } from '../../components/common/Select';
import { UserRole } from '../../types';
import { mockCities } from '../../data/mockCities';
import { User, Briefcase, Building2, ArrowRight } from 'lucide-react';

export const RegisterPage: React.FC = () => {
  const { register } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [role, setRole] = useState<UserRole>('customer');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('+251 9');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Adama');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !password) {
      addToast('Please fill in all required fields.', 'error');
      return;
    }

    setIsLoading(true);
    await register({
      name,
      email: email || `${name.toLowerCase().replace(/\s+/g, '')}@example.com`,
      phone,
      role,
      city
    });
    setIsLoading(false);
    addToast('Account registered successfully! Welcome to ServiceHub.', 'success');

    if (role === 'provider') {
      navigate('/provider/dashboard');
    } else {
      navigate('/dashboard');
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-12 text-left">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
        <div className="space-y-1 text-center">
          <span className="text-2xl">🇪🇹</span>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Create an Account
          </h1>
          <p className="text-xs text-slate-500">
            Join Ethiopia's modern local service marketplace
          </p>
        </div>

        {/* Role Selection Tabs (Section 58) */}
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
            I am joining as:
          </label>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => setRole('customer')}
              className={`p-2 rounded-xl border text-center transition-all cursor-pointer ${
                role === 'customer'
                  ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 font-bold'
                  : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
              }`}
            >
              <User className="w-4 h-4 mx-auto mb-1 text-emerald-600" />
              <span className="text-xs block">Customer</span>
            </button>

            <button
              type="button"
              onClick={() => setRole('provider')}
              className={`p-2 rounded-xl border text-center transition-all cursor-pointer ${
                role === 'provider'
                  ? 'border-amber-600 bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 font-bold'
                  : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
              }`}
            >
              <Briefcase className="w-4 h-4 mx-auto mb-1 text-amber-600" />
              <span className="text-xs block">Provider</span>
            </button>

            <button
              type="button"
              onClick={() => setRole('provider')}
              className={`p-2 rounded-xl border text-center transition-all cursor-pointer border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-300`}
            >
              <Building2 className="w-4 h-4 mx-auto mb-1 text-purple-600" />
              <span className="text-xs block">Business</span>
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Full Name or Business Name"
            placeholder={role === 'customer' ? 'Dawit Haile' : 'Abebe Electrical Services'}
            value={name}
            onChange={e => setName(e.target.value)}
            required
          />

          <Input
            type="tel"
            label="Phone Number (+251)"
            placeholder="+251 91 123 4567"
            value={phone}
            onChange={e => setPhone(e.target.value)}
            required
          />

          <Input
            type="email"
            label="Email Address (Optional)"
            placeholder="dawit@example.com"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />

          <Select
            label="City"
            value={city}
            onChange={e => setCity(e.target.value)}
            options={mockCities.map(c => ({ value: c.name, label: c.name }))}
          />

          <Input
            type="password"
            label="Choose Password"
            placeholder="••••••••"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />

          <Button
            type="submit"
            variant="primary"
            className="w-full"
            isLoading={isLoading}
            rightIcon={<ArrowRight className="w-4 h-4" />}
          >
            Create {role === 'provider' ? 'Provider' : 'Customer'} Account
          </Button>
        </form>

        <div className="text-center text-xs text-slate-500 border-t border-slate-100 dark:border-slate-800 pt-4">
          Already have an account?{' '}
          <Link to="/login" className="font-bold text-emerald-700 dark:text-emerald-400 hover:underline">
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
};
