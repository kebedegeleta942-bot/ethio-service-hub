import React, { useState, useRef, useEffect } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { ThemeToggle } from '../common/ThemeToggle';
import { LanguageSelector } from '../common/LanguageSelector';
import { AdminGlobalSearchModal } from './AdminGlobalSearchModal';
import {
  Search,
  Bell,
  Menu,
  ShieldCheck,
  ExternalLink,
  ChevronDown,
  LogOut,
  Settings,
  CheckCircle2,
  AlertTriangle,
  Building,
  UserCheck
} from 'lucide-react';

interface AdminHeaderProps {
  onToggleMobileSidebar: () => void;
  isSidebarCollapsed?: boolean;
}

export const AdminHeader: React.FC<AdminHeaderProps> = ({ onToggleMobileSidebar }) => {
  const { user, logout } = useAuth();
  const { verifications, complaints } = useData();
  const location = useLocation();
  const navigate = useNavigate();

  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotificationsOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Keyboard shortcut Ctrl+K / Cmd+K for search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchModalOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Determine current page title & breadcrumbs
  const getBreadcrumb = () => {
    const path = location.pathname;
    if (path === '/admin') return { title: 'Operations Dashboard', section: 'Overview', sub: 'Executive Summary' };
    if (path === '/admin/users') return { title: 'User Management', section: 'Management', sub: 'Customers & Staff' };
    if (path === '/admin/providers') return { title: 'Provider Directory', section: 'Management', sub: 'Trades & Pros' };
    if (path === '/admin/businesses') return { title: 'Registered Businesses', section: 'Management', sub: 'Verified LLCs' };
    if (path === '/admin/categories') return { title: 'Service Categories', section: 'Management', sub: 'Taxonomy' };
    if (path === '/admin/services') return { title: 'Service Catalog', section: 'Management', sub: 'Service Catalog' };
    if (path === '/admin/bookings') return { title: 'Platform Bookings', section: 'Management', sub: 'Work Orders' };
    if (path === '/admin/verifications') return { title: 'Trade Verifications', section: 'Trust & Safety', sub: 'Credentials Queue' };
    if (path === '/admin/reviews') return { title: 'Customer Reviews', section: 'Trust & Safety', sub: 'Ratings & Feedback' };
    if (path === '/admin/complaints') return { title: 'Disputes & Inquiries', section: 'Trust & Safety', sub: 'Resolution Center' };
    if (path === '/admin/analytics') return { title: 'Platform Analytics', section: 'Finance & Growth', sub: 'Market Insights' };
    if (path === '/admin/settings') return { title: 'System Settings', section: 'System', sub: 'Configuration' };
    return { title: 'Admin Console', section: 'Platform', sub: 'Operations' };
  };

  const breadcrumb = getBreadcrumb();
  const pendingVerifsCount = verifications.filter(v => v.status === 'PENDING').length;
  const openComplaintsCount = complaints.filter(c => c.status === 'OPEN' || c.status === 'UNDER_REVIEW').length;
  const totalAlerts = pendingVerifsCount + openComplaintsCount;

  return (
    <>
      <header className="sticky top-0 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-4">
            {/* Left: Mobile trigger & Breadcrumbs */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onToggleMobileSidebar}
                className="md:hidden p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
                aria-label="Open navigation menu"
              >
                <Menu className="w-5 h-5" />
              </button>

              <div className="text-left">
                <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  <span className="text-emerald-700 dark:text-emerald-400 font-bold tracking-wide uppercase text-[10px]">ETHIO SERVICEHUB</span>
                  <span>/</span>
                  <span>{breadcrumb.section}</span>
                  <span>/</span>
                  <span className="text-slate-700 dark:text-slate-300 font-semibold">{breadcrumb.sub}</span>
                </div>
                <h1 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight leading-none mt-0.5">
                  {breadcrumb.title}
                </h1>
              </div>
            </div>

            {/* Center: Global Search Trigger Button */}
            <div className="hidden lg:flex flex-1 max-w-md mx-4">
              <button
                type="button"
                onClick={() => setSearchModalOpen(true)}
                className="w-full flex items-center justify-between px-3.5 py-2 bg-slate-50 dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-xl text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-all cursor-pointer shadow-2xs group"
              >
                <div className="flex items-center gap-2.5">
                  <Search className="w-4 h-4 text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform" />
                  <span className="font-normal">Search users, providers, bookings, disputes...</span>
                </div>
                <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-semibold text-slate-500 dark:text-slate-400 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded shadow-2xs">
                  ⌘K
                </kbd>
              </button>
            </div>

            {/* Right: Quick actions, notifications, theme, language, admin profile */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Search Icon on mobile */}
              <button
                type="button"
                onClick={() => setSearchModalOpen(true)}
                className="lg:hidden p-2 text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
                title="Search"
              >
                <Search className="w-4 h-4" />
              </button>

              {/* View Public Site button */}
              <Link
                to="/"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden xl:flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-emerald-400 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-750 border border-slate-200 dark:border-slate-700 rounded-lg transition-colors"
                title="View customer facing website"
              >
                <span>Live Marketplace</span>
                <ExternalLink className="w-3 h-3" />
              </Link>

              {/* Language Selector */}
              <LanguageSelector />

              {/* Theme Toggle */}
              <ThemeToggle />

              {/* Notifications Popover */}
              <div className="relative" ref={notifRef}>
                <button
                  type="button"
                  onClick={() => setNotificationsOpen(prev => !prev)}
                  className="relative p-2 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors cursor-pointer"
                  aria-label="Notifications"
                >
                  <Bell className="w-4 h-4" />
                  {totalAlerts > 0 && (
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-amber-500 ring-2 ring-white dark:ring-slate-900 animate-pulse" />
                  )}
                </button>

                {notificationsOpen && (
                  <div className="absolute right-0 mt-2 w-80 sm:w-88 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl z-50 overflow-hidden text-left animate-in fade-in slide-in-from-top-2">
                    <div className="p-3.5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-xs text-slate-900 dark:text-white">Admin Notifications</span>
                        <span className="px-1.5 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800">
                          {totalAlerts} Attention
                        </span>
                      </div>
                      <span className="text-[10px] text-slate-400">Real-time</span>
                    </div>

                    <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-72 overflow-y-auto text-xs">
                      {pendingVerifsCount > 0 && (
                        <Link
                          to="/admin/verifications"
                          onClick={() => setNotificationsOpen(false)}
                          className="p-3 hover:bg-slate-50 dark:hover:bg-slate-800/50 flex items-start gap-3 transition-colors block"
                        >
                          <div className="w-7 h-7 rounded-lg bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-400 flex items-center justify-center shrink-0 mt-0.5">
                            <ShieldCheck className="w-4 h-4" />
                          </div>
                          <div>
                            <p className="font-semibold text-slate-800 dark:text-slate-200">
                              {pendingVerifsCount} Trade Credentials Pending
                            </p>
                            <p className="text-[11px] text-slate-500 mt-0.5">
                              Electricians & plumbers waiting for TIN and Kebele validation.
                            </p>
                            <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">Review credentials →</span>
                          </div>
                        </Link>
                      )}

                      {openComplaintsCount > 0 && (
                        <Link
                          to="/admin/complaints"
                          onClick={() => setNotificationsOpen(false)}
                          className="p-3 hover:bg-slate-50 dark:hover:bg-slate-800/50 flex items-start gap-3 transition-colors block"
                        >
                          <div className="w-7 h-7 rounded-lg bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-400 flex items-center justify-center shrink-0 mt-0.5">
                            <AlertTriangle className="w-4 h-4" />
                          </div>
                          <div>
                            <p className="font-semibold text-slate-800 dark:text-slate-200">
                              {openComplaintsCount} Active Customer Disputes
                            </p>
                            <p className="text-[11px] text-slate-500 mt-0.5">
                              Unresolved inquiries require administrator mediation.
                            </p>
                            <span className="text-[10px] text-rose-600 dark:text-rose-400 font-medium">Open dispute desk →</span>
                          </div>
                        </Link>
                      )}

                      <div className="p-3 hover:bg-slate-50 dark:hover:bg-slate-800/50 flex items-start gap-3 transition-colors">
                        <div className="w-7 h-7 rounded-lg bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                          <CheckCircle2 className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="font-semibold text-slate-800 dark:text-slate-200">
                            Daily Platform Sync Complete
                          </p>
                          <p className="text-[11px] text-slate-500 mt-0.5">
                            Adama and national nodes synchronized successfully.
                          </p>
                          <span className="text-[10px] text-slate-400">12 minutes ago</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-2.5 bg-slate-50 dark:bg-slate-950 border-t border-slate-100 dark:border-slate-800 text-center">
                      <Link
                        to="/admin/analytics"
                        onClick={() => setNotificationsOpen(false)}
                        className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
                      >
                        View Full Platform Telemetry
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              {/* Admin Profile Dropdown */}
              <div className="relative" ref={profileRef}>
                <button
                  type="button"
                  onClick={() => setProfileDropdownOpen(prev => !prev)}
                  className="flex items-center gap-2.5 p-1 sm:px-2 sm:py-1 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer border border-transparent hover:border-slate-200 dark:hover:border-slate-700"
                >
                  <div className="relative">
                    <img
                      src={user?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120"}
                      alt=""
                      className="w-8 h-8 rounded-full object-cover ring-2 ring-emerald-600/30"
                    />
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-slate-900" />
                  </div>
                  <div className="hidden sm:block text-left leading-tight">
                    <div className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1">
                      <span>{user?.name || 'Meron Tadesse'}</span>
                      <ChevronDown className="w-3 h-3 text-slate-400" />
                    </div>
                    <div className="text-[10px] font-medium text-emerald-600 dark:text-emerald-400">
                      Super Administrator
                    </div>
                  </div>
                </button>

                {profileDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl z-50 overflow-hidden text-left text-xs py-1.5 animate-in fade-in">
                    <div className="px-3.5 py-2.5 border-b border-slate-100 dark:border-slate-800">
                      <p className="font-bold text-slate-900 dark:text-white">{user?.name || 'Meron Tadesse'}</p>
                      <p className="text-[11px] text-slate-500 truncate">{user?.email || 'admin@ethioservicehub.et'}</p>
                      <div className="mt-1.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
                        <UserCheck className="w-3 h-3" />
                        <span>Platform Super Admin</span>
                      </div>
                    </div>

                    <Link
                      to="/admin/settings"
                      onClick={() => setProfileDropdownOpen(false)}
                      className="flex items-center gap-2.5 px-3.5 py-2 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    >
                      <Settings className="w-4 h-4 text-slate-400" />
                      <span>Admin System Settings</span>
                    </Link>

                    <Link
                      to="/"
                      onClick={() => setProfileDropdownOpen(false)}
                      className="flex items-center gap-2.5 px-3.5 py-2 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4 text-slate-400" />
                      <span>Back to Public Marketplace</span>
                    </Link>

                    <div className="border-t border-slate-100 dark:border-slate-800 my-1" />

                    <button
                      type="button"
                      onClick={() => {
                        setProfileDropdownOpen(false);
                        logout();
                        navigate('/login');
                      }}
                      className="w-full flex items-center gap-2.5 px-3.5 py-2 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors cursor-pointer font-medium"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Global Search Modal */}
      <AdminGlobalSearchModal
        isOpen={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
      />
    </>
  );
};
