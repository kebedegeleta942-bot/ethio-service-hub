import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  Home, 
  Search, 
  Calendar, 
  MessageSquare, 
  User, 
  LayoutDashboard, 
  Inbox, 
  Users, 
  Shield 
} from 'lucide-react';

export const MobileNav: React.FC = () => {
  const { user } = useAuth();
  const location = useLocation();

  // Pick links according to persona
  let items = [
    { label: 'Home', icon: Home, path: '/' },
    { label: 'Search', icon: Search, path: '/providers' },
    { label: 'Bookings', icon: Calendar, path: '/dashboard/bookings' },
    { label: 'Messages', icon: MessageSquare, path: '/dashboard/messages' },
    { label: 'Profile', icon: User, path: '/dashboard/profile' }
  ];

  if (user?.role === 'provider') {
    items = [
      { label: 'Dashboard', icon: LayoutDashboard, path: '/provider/dashboard' },
      { label: 'Requests', icon: Inbox, path: '/provider/requests' },
      { label: 'Bookings', icon: Calendar, path: '/provider/bookings' },
      { label: 'Messages', icon: MessageSquare, path: '/provider/messages' },
      { label: 'Profile', icon: User, path: '/provider/profile' }
    ];
  } else if (user?.role === 'admin') {
    items = [
      { label: 'Dashboard', icon: LayoutDashboard, path: '/admin' },
      { label: 'Users', icon: Users, path: '/admin/users' },
      { label: 'Bookings', icon: Calendar, path: '/admin/bookings' },
      { label: 'Verify', icon: Shield, path: '/admin/verifications' },
      { label: 'More', icon: User, path: '/admin/settings' }
    ];
  }

  return (
    <nav aria-label="Quick navigation" className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 py-1.5 px-2">
      <div className="flex items-center justify-around max-w-md mx-auto">
        {items.map(item => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path));
          return (
            <Link
              key={item.label}
              to={item.path}
              aria-current={isActive ? 'page' : undefined}
              className={`flex flex-col items-center justify-center py-1 px-2 min-w-[56px] rounded-lg transition-colors ${
                isActive
                  ? 'text-emerald-700 dark:text-emerald-400 font-bold'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Icon className="w-5 h-5 mb-0.5" />
              <span className="text-[10px] tracking-tight">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};
