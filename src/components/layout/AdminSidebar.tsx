import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { 
  LayoutDashboard, 
  BarChart3, 
  Users, 
  Briefcase, 
  Building2, 
  Layers, 
  Wrench, 
  Calendar, 
  ShieldCheck, 
  Star, 
  AlertTriangle, 
  CreditCard, 
  Settings, 
  LogOut, 
  ChevronLeft, 
  ChevronRight, 
  HelpCircle,
  ExternalLink,
  ShieldAlert,
  Wallet
} from 'lucide-react';

interface AdminSidebarProps {
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
  isMobileDrawer?: boolean;
  onCloseMobileDrawer?: () => void;
}

interface NavSection {
  title: string;
  items: {
    label: string;
    path: string;
    icon: React.ElementType;
    exact?: boolean;
    badge?: number;
    badgeVariant?: 'amber' | 'rose' | 'emerald';
  }[];
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({
  isCollapsed = false,
  onToggleCollapse,
  isMobileDrawer = false,
  onCloseMobileDrawer
}) => {
  const { user, logout } = useAuth();
  const { verifications, complaints } = useData();
  const navigate = useNavigate();

  const pendingVerifs = verifications.filter(v => v.status === 'PENDING').length;
  const openComplaints = complaints.filter(c => c.status === 'OPEN' || c.status === 'UNDER_REVIEW').length;

  const sections: NavSection[] = [
    {
      title: 'OVERVIEW',
      items: [
        { label: 'Dashboard', path: '/admin', icon: LayoutDashboard, exact: true },
        { label: 'Analytics', path: '/admin/analytics', icon: BarChart3 }
      ]
    },
    {
      title: 'MANAGEMENT',
      items: [
        { label: 'Users', path: '/admin/users', icon: Users },
        { label: 'Providers', path: '/admin/providers', icon: Briefcase },
        { label: 'Businesses', path: '/admin/businesses', icon: Building2 },
        { label: 'Services', path: '/admin/services', icon: Wrench },
        { label: 'Categories', path: '/admin/categories', icon: Layers },
        { label: 'Bookings', path: '/admin/bookings', icon: Calendar }
      ]
    },
    {
      title: 'TRUST & SAFETY',
      items: [
        { 
          label: 'Verification', 
          path: '/admin/verifications', 
          icon: ShieldCheck, 
          badge: pendingVerifs > 0 ? pendingVerifs : undefined,
          badgeVariant: 'amber'
        },
        { label: 'Reviews', path: '/admin/reviews', icon: Star },
        { 
          label: 'Complaints', 
          path: '/admin/complaints', 
          icon: AlertTriangle, 
          badge: openComplaints > 0 ? openComplaints : undefined,
          badgeVariant: 'rose'
        }
      ]
    },
    {
      title: 'FINANCE',
      items: [
        { label: 'Revenue & Plans', path: '/admin/analytics', icon: Wallet }
      ]
    },
    {
      title: 'SYSTEM',
      items: [
        { label: 'Settings', path: '/admin/settings', icon: Settings }
      ]
    }
  ];

  const handleLinkClick = () => {
    if (isMobileDrawer && onCloseMobileDrawer) {
      onCloseMobileDrawer();
    }
  };

  const handleSignOut = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside
      aria-label="Admin navigation"
      className={`bg-slate-900 border-r border-slate-800 text-white flex flex-col shrink-0 transition-all duration-300 select-none ${
        isCollapsed ? 'w-20' : 'w-64'
      } ${
        isMobileDrawer 
          ? 'relative h-full w-full' 
          : 'min-h-[calc(100vh-4rem)] sticky top-16 h-[calc(100vh-4rem)]'
      }`}
    >
      {/* Brand Header */}
      <div className={`p-4 border-b border-slate-800/80 flex items-center justify-between ${isCollapsed ? 'justify-center' : ''}`}>
        <div className="flex items-center gap-3 overflow-hidden">
          {/* Authentic Ethiopian-inspired Logo Emblem: deep green + gold warm dot */}
          <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-600 to-emerald-800 flex items-center justify-center font-black text-white shadow-md shadow-emerald-950/50 shrink-0">
            <span className="tracking-tighter text-sm font-black">ESH</span>
            <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-amber-400 ring-2 ring-slate-900" />
          </div>

          {!isCollapsed && (
            <div className="text-left overflow-hidden">
              <h2 className="text-sm font-extrabold text-white tracking-tight flex items-center gap-1.5 leading-none">
                <span>ETHIO</span>
                <span className="text-emerald-400">SERVICEHUB</span>
              </h2>
              <p className="text-[10px] uppercase tracking-wider font-semibold text-slate-400 mt-1">
                Admin Console
              </p>
            </div>
          )}
        </div>

        {/* Collapse toggle button on desktop */}
        {!isMobileDrawer && onToggleCollapse && (
          <button
            type="button"
            onClick={onToggleCollapse}
            className={`p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer ${
              isCollapsed ? 'hidden' : 'block'
            }`}
            title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Navigation Groups */}
      <nav aria-label="Admin sections" className="p-3 space-y-5 flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-700">
        {sections.map(section => (
          <div key={section.title} className="space-y-1">
            {/* Section Label */}
            {!isCollapsed ? (
              <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-wider px-3 mb-1 text-left">
                {section.title}
              </h3>
            ) : (
              <div className="h-px bg-slate-800/80 my-2 mx-2" />
            )}

            {/* Section Items */}
            {section.items.map(item => {
              const Icon = item.icon;
              return (
                <div key={item.path} className="relative group">
                  <NavLink
                    to={item.path}
                    end={item.exact}
                    onClick={handleLinkClick}
                    aria-label={isCollapsed ? item.label : undefined}
                    className={({ isActive }) =>
                      `flex items-center ${
                        isCollapsed ? 'justify-center px-0 py-2.5' : 'justify-between px-3 py-2'
                      } rounded-xl text-xs font-medium transition-all relative ${
                        isActive
                          ? 'bg-emerald-950/70 text-emerald-300 font-semibold border-l-3 border-emerald-500 shadow-inner'
                          : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/60'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <div className="flex items-center gap-3 min-w-0">
                          <Icon
                            className={`w-4 h-4 shrink-0 transition-colors ${
                              isActive ? 'text-emerald-400' : 'text-slate-400 group-hover:text-slate-200'
                            }`}
                          />
                          {!isCollapsed && (
                            <span className="truncate">{item.label}</span>
                          )}
                        </div>

                        {!isCollapsed && item.badge !== undefined && (
                          <span
                            className={`text-[10px] font-extrabold px-1.5 py-0.5 rounded-full ${
                              item.badgeVariant === 'rose'
                                ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                                : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                            }`}
                          >
                            {item.badge}
                          </span>
                        )}

                        {/* Collapsed notification pip */}
                        {isCollapsed && item.badge !== undefined && (
                          <span className="absolute top-1.5 right-2 w-2 h-2 rounded-full bg-amber-400 ring-2 ring-slate-900" />
                        )}
                      </>
                    )}
                  </NavLink>

                  {/* Tooltip in collapsed mode */}
                  {isCollapsed && (
                    <div className="absolute left-full ml-2 top-1/2 -translate-y-1/2 px-2.5 py-1 bg-slate-800 text-white text-xs font-semibold rounded-lg shadow-xl opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-opacity z-50 whitespace-nowrap border border-slate-700">
                      {item.label}
                      {item.badge && ` (${item.badge})`}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Footer / User Profile & Logout */}
      <div className="p-3 border-t border-slate-800/80 bg-slate-950/40 space-y-2">
        {/* Expand button if collapsed */}
        {isCollapsed && onToggleCollapse && !isMobileDrawer && (
          <button
            type="button"
            onClick={onToggleCollapse}
            className="w-full flex items-center justify-center p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            title="Expand Sidebar"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        )}

        {/* Admin info badge */}
        {!isCollapsed && (
          <div className="px-3 py-2 rounded-xl bg-slate-800/50 border border-slate-800 flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-full bg-emerald-700 text-white font-bold flex items-center justify-center text-xs ring-1 ring-emerald-500/40">
              {user?.name ? user.name[0] : 'M'}
            </div>
            <div className="text-left overflow-hidden">
              <p className="text-xs font-bold text-white truncate">
                {user?.name || 'Meron Tadesse'}
              </p>
              <div className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span className="text-[10px] text-slate-400 truncate">Adama Super Admin</span>
              </div>
            </div>
          </div>
        )}

        {/* Sign Out Button */}
        <button
          type="button"
          onClick={handleSignOut}
          className={`w-full flex items-center ${
            isCollapsed ? 'justify-center p-2' : 'gap-2.5 px-3 py-2'
          } text-xs font-medium text-slate-400 hover:text-rose-400 hover:bg-rose-950/20 rounded-xl transition-colors cursor-pointer`}
          title="Sign Out of Admin Console"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          {!isCollapsed && <span>Sign Out</span>}
        </button>
      </div>
    </aside>
  );
};
