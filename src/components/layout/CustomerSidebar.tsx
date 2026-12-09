import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { 
  LayoutDashboard, 
  Calendar, 
  Heart, 
  MessageSquare, 
  Bell, 
  Star, 
  User, 
  Settings, 
  LogOut 
} from 'lucide-react';

interface SidebarProps {
  /** Called after a link is clicked, e.g. to close the mobile drawer. */
  onNavigate?: () => void;
}

export const CustomerSidebar: React.FC<SidebarProps> = ({ onNavigate }) => {
  const { user, logout } = useAuth();
  const { notifications, conversations } = useData();

  const unreadNotifs = notifications.filter(n => !n.isRead).length;
  const unreadMessages = conversations.reduce((acc, c) => acc + (c.unreadCount || 0), 0);

  const links = [
    { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard, exact: true },
    { label: 'My Bookings', path: '/dashboard/bookings', icon: Calendar },
    { label: 'Favorites', path: '/dashboard/favorites', icon: Heart },
    { label: 'Messages', path: '/dashboard/messages', icon: MessageSquare, badge: unreadMessages > 0 ? unreadMessages : undefined },
    { label: 'Notifications', path: '/dashboard/notifications', icon: Bell, badge: unreadNotifs > 0 ? unreadNotifs : undefined },
    { label: 'Reviews', path: '/dashboard/reviews', icon: Star },
    { label: 'Profile', path: '/dashboard/profile', icon: User },
    { label: 'Settings', path: '/dashboard/settings', icon: Settings }
  ];

  return (
    <aside aria-label="Dashboard navigation" className="w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col shrink-0 min-h-[calc(100vh-4rem)] text-left">
      {/* User profile chip */}
      <div className="p-5 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <img
            src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=256'}
            alt={user?.name || 'Customer'}
            className="w-10 h-10 rounded-full object-cover border border-emerald-500/30"
            referrerPolicy="no-referrer"
          />
          <div className="overflow-hidden">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white truncate">
              {user?.name || 'Customer'}
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
              {user?.city || 'Adama'} · Customer
            </p>
          </div>
        </div>
      </div>

      {/* Nav list */}
      <nav aria-label="Dashboard sections" className="p-3 space-y-1 flex-1">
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
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 font-bold'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                }`
              }
            >
              <div className="flex items-center gap-3">
                <Icon className="w-4 h-4 shrink-0" />
                <span>{link.label}</span>
              </div>
              {link.badge && (
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-emerald-600 text-white">
                  {link.badge}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Sign out */}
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
