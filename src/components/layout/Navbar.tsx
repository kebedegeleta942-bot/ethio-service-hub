import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { useToast } from '../../context/ToastContext';
import { LanguageSelector } from '../common/LanguageSelector';
import { ThemeToggle } from '../common/ThemeToggle';
import { BrandLogo } from '../common/BrandLogo';
import { Menu, X, User as UserIcon, LayoutDashboard, LogOut, Shield, Briefcase, UserCheck } from 'lucide-react';
import { UserRole } from '../../types';

export const Navbar: React.FC = () => {
  const { user, isAuthenticated, logout, switchRole } = useAuth();
  const { t } = useLanguage();
  const { addToast } = useToast();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);

  // Close the account menu on Escape or when clicking elsewhere
  useEffect(() => {
    if (!userDropdownOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setUserDropdownOpen(false);
    };
    const onClick = (e: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) setUserDropdownOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, [userDropdownOpen]);

  const handleSwitchPersona = (role: UserRole | 'guest') => {
    switchRole(role);
    setUserDropdownOpen(false);
    setMobileMenuOpen(false);

    if (role === 'customer') {
      addToast('Switched to Customer persona (Dawit Haile)', 'success');
      navigate('/dashboard');
    } else if (role === 'provider') {
      addToast('Switched to Provider persona (Abebe Electrical Services)', 'success');
      navigate('/provider/dashboard');
    } else if (role === 'admin') {
      addToast('Switched to Admin persona (Meron Tadesse)', 'success');
      navigate('/admin');
    } else {
      addToast('Switched to Guest Visitor', 'info');
      navigate('/');
    }
  };

  const navLinks = [
    { label: t('nav.home', 'Home'), path: '/' },
    { label: t('nav.services', 'Services'), path: '/services' },
    { label: t('nav.providers', 'Providers'), path: '/providers' },
    { label: t('nav.howItWorks', 'How It Works'), path: '/how-it-works' },
    { label: t('nav.becomeProvider', 'Become a Provider'), path: '/become-provider' }
  ];

  const getDashboardPath = () => {
    if (!user) return '/dashboard';
    if (user.role === 'admin') return '/admin';
    if (user.role === 'provider') return '/provider/dashboard';
    return '/dashboard';
  };

  return (
    <header className="sticky top-0 z-40 bg-white/85 dark:bg-slate-950/85 backdrop-blur-xl border-b border-slate-200/80 dark:border-slate-800 transition-colors">
      <div className="tricolor-bar" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Zone 1: Single text element wordmark with Ethiopian flag indicator */}
          <div className="flex items-center gap-3 shrink-0">
            <Link to="/" className="group" aria-label="Ethio ServiceHub home">
              <BrandLogo />
            </Link>
          </div>

          {/* Zone 2: 4-5 clean text navigation links */}
          <nav aria-label="Main" className="hidden md:flex items-center gap-1 text-sm font-semibold text-slate-600 dark:text-slate-300">
            {navLinks.map(link => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-3 py-2 rounded-lg transition-colors hover:text-emerald-700 hover:bg-emerald-50 dark:hover:text-emerald-400 dark:hover:bg-emerald-950/40 ${
                    isActive ? 'text-emerald-800 bg-emerald-50 dark:text-emerald-300 dark:bg-emerald-950/50 font-bold' : ''
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Actions (Language, Theme, Auth) */}
          <div className="flex items-center gap-3 shrink-0">
            <LanguageSelector compact={true} />
            <ThemeToggle />

            {isAuthenticated && user ? (
              <div className="relative" ref={userMenuRef}>
                <button
                  onClick={() => setUserDropdownOpen(prev => !prev)}
                  aria-haspopup="menu"
                  aria-expanded={userDropdownOpen}
                  className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  aria-label="User menu"
                >
                  <img
                    src={user.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=256'}
                    alt={user.name}
                    className="w-8 h-8 rounded-full object-cover border border-slate-200 dark:border-slate-700"
                    referrerPolicy="no-referrer"
                  />
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-200 hidden lg:inline max-w-[120px] truncate">
                    {user.name.split(' ')[0]}
                  </span>
                </button>

                {userDropdownOpen && (
                  <div 
                    className="absolute right-0 mt-2 w-52 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xl py-2 z-50 text-left"
                    onClick={() => setUserDropdownOpen(false)}
                  >
                    <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-800">
                      <p className="text-xs font-bold text-slate-900 dark:text-white truncate">{user.name}</p>
                      <p className="text-xs text-slate-500 capitalize">{user.role}</p>
                    </div>
                    
                    <Link
                      to={getDashboardPath()}
                      className="flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                    >
                      <LayoutDashboard className="w-4 h-4 text-emerald-600" />
                      <span>{t('nav.dashboard', 'Dashboard')}</span>
                    </Link>

                    <Link
                      to={user.role === 'provider' ? '/provider/profile' : user.role === 'admin' ? '/admin/settings' : '/dashboard/profile'}
                      className="flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                    >
                      <UserIcon className="w-4 h-4 text-slate-500" />
                      <span>Profile & Settings</span>
                    </Link>

                    {/* Quick Switch Persona in Dropdown */}
                    <div className="border-t border-slate-100 dark:border-slate-800 my-1 pt-1">
                      <p className="px-4 py-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                        Switch Persona
                      </p>
                      <button
                        onClick={() => handleSwitchPersona('customer')}
                        className={`w-full flex items-center justify-between px-4 py-1.5 text-xs text-left cursor-pointer transition-colors ${
                          user.role === 'customer'
                            ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 font-bold'
                            : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                        }`}
                      >
                        <span className="flex items-center gap-1.5">
                          <UserCheck className="w-3.5 h-3.5" /> Customer
                        </span>
                        {user.role === 'customer' && <span className="text-[10px]">Active</span>}
                      </button>
                      <button
                        onClick={() => handleSwitchPersona('provider')}
                        className={`w-full flex items-center justify-between px-4 py-1.5 text-xs text-left cursor-pointer transition-colors ${
                          user.role === 'provider'
                            ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 font-bold'
                            : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                        }`}
                      >
                        <span className="flex items-center gap-1.5">
                          <Briefcase className="w-3.5 h-3.5" /> Provider
                        </span>
                        {user.role === 'provider' && <span className="text-[10px]">Active</span>}
                      </button>
                      <button
                        onClick={() => handleSwitchPersona('admin')}
                        className={`w-full flex items-center justify-between px-4 py-1.5 text-xs text-left cursor-pointer transition-colors ${
                          user.role === 'admin'
                            ? 'bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 font-bold'
                            : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                        }`}
                      >
                        <span className="flex items-center gap-1.5">
                          <Shield className="w-3.5 h-3.5" /> Admin
                        </span>
                        {user.role === 'admin' && <span className="text-[10px]">Active</span>}
                      </button>
                    </div>

                    <div className="border-t border-slate-100 dark:border-slate-800 my-1" />

                    <button
                      onClick={logout}
                      className="w-full flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/20 cursor-pointer"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>{t('nav.logout', 'Sign Out')}</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="hidden sm:flex items-center gap-2">
                <Link
                  to="/login"
                  className="px-3.5 py-1.5 text-xs font-bold text-slate-700 dark:text-slate-200 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors"
                >
                  {t('nav.login', 'Log In')}
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 text-xs font-bold text-white bg-linear-to-r from-emerald-700 to-emerald-600 hover:from-emerald-800 hover:to-emerald-700 rounded-lg shadow-md shadow-emerald-900/20 transition-all whitespace-nowrap"
                >
                  {t('nav.register', 'Sign Up')}
                </Link>
              </div>
            )}

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(prev => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
              className="md:hidden p-2 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div id="mobile-menu" className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 py-4 space-y-3">
          <nav aria-label="Mobile" className="flex flex-col space-y-2">
            {navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-semibold py-2 px-3 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Mobile Persona Switcher */}
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
            <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">
              Switch Persona (Role)
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              <button
                type="button"
                onClick={() => handleSwitchPersona('customer')}
                className={`py-1.5 px-2 text-xs font-bold rounded-lg border text-center cursor-pointer transition-colors ${
                  user?.role === 'customer'
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                Customer
              </button>
              <button
                type="button"
                onClick={() => handleSwitchPersona('provider')}
                className={`py-1.5 px-2 text-xs font-bold rounded-lg border text-center cursor-pointer transition-colors ${
                  user?.role === 'provider'
                    ? 'bg-amber-600 text-white border-amber-600'
                    : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                Provider
              </button>
              <button
                type="button"
                onClick={() => handleSwitchPersona('admin')}
                className={`py-1.5 px-2 text-xs font-bold rounded-lg border text-center cursor-pointer transition-colors ${
                  user?.role === 'admin'
                    ? 'bg-purple-600 text-white border-purple-600'
                    : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                Admin
              </button>
            </div>
          </div>

          {!isAuthenticated && (
            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-col gap-2">
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-2 text-xs font-bold text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-800 rounded-lg"
              >
                {t('nav.login', 'Log In')}
              </Link>
              <Link
                to="/register"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-2 text-xs font-bold text-white bg-emerald-700 rounded-lg"
              >
                {t('nav.register', 'Sign Up')}
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
};
