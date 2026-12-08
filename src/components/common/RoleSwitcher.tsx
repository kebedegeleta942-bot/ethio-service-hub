import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { UserRole } from '../../types';
import { Shield, Briefcase, User, Eye, Check } from 'lucide-react';

export const RoleSwitcher: React.FC = () => {
  const { user, switchRole } = useAuth();
  const navigate = useNavigate();
  const { addToast } = useToast();

  const handleSwitch = (targetRole: UserRole | 'guest') => {
    switchRole(targetRole);

    if (targetRole === 'customer') {
      addToast('Switched to Customer persona (Dawit Haile) — Redirecting to Customer Portal', 'success');
      navigate('/dashboard');
    } else if (targetRole === 'provider') {
      addToast('Switched to Provider persona (Abebe Electrical Services) — Redirecting to Provider Portal', 'success');
      navigate('/provider/dashboard');
    } else if (targetRole === 'admin') {
      addToast('Switched to Admin persona (Meron Tadesse) — Redirecting to Admin Portal', 'success');
      navigate('/admin');
    } else {
      addToast('Switched to Guest Visitor — Redirecting to Home', 'info');
      navigate('/');
    }
  };

  const currentRole = user ? user.role : 'guest';

  return (
    <div className="bg-slate-900 text-white text-xs py-2 px-3 sm:px-6 border-b border-slate-800 flex items-center justify-between flex-wrap gap-2.5 z-50 shadow-xs">
      <div className="flex items-center gap-2">
        <span className="flex items-center gap-1.5 font-medium text-slate-300">
          <Eye className="w-3.5 h-3.5 text-emerald-400" />
          <span className="hidden sm:inline">Active Persona:</span>
        </span>
        <span className="font-bold text-emerald-400 flex items-center gap-1.5">
          {user ? (
            <>
              <span>{user.name}</span>
              <span className="px-1.5 py-0.2 rounded text-[10px] uppercase font-extrabold bg-emerald-950 text-emerald-300 border border-emerald-800">
                {user.role}
              </span>
            </>
          ) : (
            <span className="text-slate-300 font-semibold">Guest Visitor (Logged Out)</span>
          )}
        </span>
      </div>

      <div className="flex items-center gap-1.5">
        <span className="text-slate-400 font-medium hidden md:inline">Switch Role:</span>
        <div className="inline-flex rounded-lg shadow-inner bg-slate-800/90 p-0.5 border border-slate-700/60" role="group">
          {/* Customer */}
          <button
            type="button"
            onClick={() => handleSwitch('customer')}
            className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-all flex items-center gap-1 cursor-pointer ${
              currentRole === 'customer'
                ? 'bg-emerald-600 text-white shadow-sm ring-1 ring-emerald-400'
                : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
            }`}
            title="Switch to Customer persona (Dawit Haile)"
          >
            <User className="w-3 h-3" />
            <span>Customer</span>
            {currentRole === 'customer' && <Check className="w-3 h-3 ml-0.5" />}
          </button>

          {/* Provider */}
          <button
            type="button"
            onClick={() => handleSwitch('provider')}
            className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-all flex items-center gap-1 cursor-pointer ${
              currentRole === 'provider'
                ? 'bg-amber-600 text-white shadow-sm ring-1 ring-amber-400'
                : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
            }`}
            title="Switch to Provider persona (Abebe Electrical Services)"
          >
            <Briefcase className="w-3 h-3" />
            <span>Provider</span>
            {currentRole === 'provider' && <Check className="w-3 h-3 ml-0.5" />}
          </button>

          {/* Admin */}
          <button
            type="button"
            onClick={() => handleSwitch('admin')}
            className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-all flex items-center gap-1 cursor-pointer ${
              currentRole === 'admin'
                ? 'bg-purple-600 text-white shadow-sm ring-1 ring-purple-400'
                : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
            }`}
            title="Switch to Admin persona (Meron Tadesse)"
          >
            <Shield className="w-3 h-3" />
            <span>Admin</span>
            {currentRole === 'admin' && <Check className="w-3 h-3 ml-0.5" />}
          </button>

          {/* Guest */}
          <button
            type="button"
            onClick={() => handleSwitch('guest')}
            className={`px-2 py-1 text-xs font-semibold rounded-md transition-all cursor-pointer ${
              currentRole === 'guest'
                ? 'bg-slate-600 text-white shadow-sm ring-1 ring-slate-400'
                : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
            }`}
            title="Switch to unauthenticated guest visitor"
          >
            <span>Guest</span>
            {currentRole === 'guest' && <Check className="w-3 h-3 inline ml-1" />}
          </button>
        </div>
      </div>
    </div>
  );
};
