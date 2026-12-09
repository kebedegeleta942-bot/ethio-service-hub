import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { 
  LayoutDashboard, 
  Inbox, 
  Calendar, 
  Wrench, 
  Image, 
  MessageSquare, 
  Star, 
  Wallet, 
  BarChart3, 
  User, 
  Settings, 
  LogOut,
  ShieldCheck
} from 'lucide-react';

interface SidebarProps {
  /** Called after a link is clicked, e.g. to close the mobile drawer. */
  onNavigate?: () => void;
}

export const ProviderSidebar: React.FC<SidebarProps> = ({ onNavigate }) => {
  const { user, logout } = useAuth();
  const { bookings, providers } = useData();

  const currentProvider = providers.find(p => p.userId === user?.id) || providers[0];
  const pendingRequests = bookings.filter(b => b.providerId === currentProvider.id && b.status === 'PENDING').length;

  const links = [
    { label: 'Overview', path: '/provider/dashboard', icon: LayoutDashboard, exact: true },
    { label: 'Service Requests', path: '/provider/requests', icon: Inbox, badge: pendingRequests > 0 ? pendingRequests : undefined },
    { label: 'Bookings & Jobs', path: '/provider/bookings', icon: Calendar },
    { label: 'My Services', path: '/provider/services', icon: Wrench },
    { label: 'Portfolio Gallery', path: '/provider/portfolio', icon: Image },
    { label: 'Messages', path: '/provider/messages', icon: MessageSquare },
    { label: 'Reviews & Feedback', path: '/provider/reviews', icon: Star },
    { label: 'Earnings (ETB)', path: '/provider/earnings', icon: Wallet },
    { label: 'Analytics', path: '/provider/analytics', icon: BarChart3 },
    { label: 'Business Profile', path: '/provider/profile', icon: User },
    { label: 'Settings', path: '/provider/settings', icon: Settings }
  ];

  return (
    <aside aria-label="Dashboard navigation" className="w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col shrink-0 min-h-[calc(100vh-4rem)] text-left">
      <div className="p-5 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <img
            src={currentProvider.avatar}
            alt={currentProvider.businessName}
            className="w-10 h-10 rounded-full object-cover border border-amber-500/40"
            referrerPolicy="no-referrer"
          />
          <div className="overflow-hidden">
            <div className="flex items-center gap-1.5">
              <h4 className="text-sm font-bold text-slate-900 dark:text-white truncate">
                {currentProvider.businessName}
              </h4>
              {currentProvider.isVerified && (
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
              )}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
              {currentProvider.ownerName} · {currentProvider.city}
            </p>
          </div>
        </div>
      </div>

      <nav aria-label="Dashboard sections" className="p-3 space-y-1 flex-1 overflow-y-auto">
        {links.map(link => {
          const Icon = link.icon;
          return (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.exact}
              onClick={onNavigate}
              className={({ isActive }) =>
                `flex items-center justify-between px-3.5 py-2.5 rounded-lg text-xs font-semibold transition-colors ${
                  isActive
                    ? 'bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-400 font-bold'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                }`
              }
            >
              <div className="flex items-center gap-3">
                <Icon className="w-4 h-4 shrink-0" />
                <span>{link.label}</span>
              </div>
              {link.badge && (
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-amber-600 text-white">
                  {link.badge}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-100 dark:border-slate-800">
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-3 py-2 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-lg transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
};
