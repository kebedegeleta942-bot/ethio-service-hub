import React, { useState } from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import { Navbar } from '../components/layout/Navbar';
import { CustomerSidebar } from '../components/layout/CustomerSidebar';
import { MobileNav } from '../components/layout/MobileNav';
import { RoleSwitcher } from '../components/common/RoleSwitcher';
import { useAuth } from '../context/AuthContext';
import { SkipLink } from '../components/common/SkipLink';
import { PageTransition } from '../components/common/PageTransition';
import { MobileSidebarDrawer } from '../components/layout/MobileSidebarDrawer';
import { Menu } from 'lucide-react';

export const CustomerLayout: React.FC = () => {
  const { user, isAuthenticated } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  // Frontend route guard (Section 76)
  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }

  // Redirect if role is not customer
  if (user.role === 'provider') {
    return <Navigate to="/provider/dashboard" replace />;
  }
  if (user.role === 'admin') {
    return <Navigate to="/admin" replace />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      <SkipLink />
      <RoleSwitcher />
      <Navbar />
      <div className="flex-1 flex max-w-7xl w-full mx-auto pb-16 md:pb-0">
        <div className="hidden md:block">
          <CustomerSidebar />
        </div>
        <main id="main-content" tabIndex={-1} className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 overflow-x-hidden focus:outline-none">
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-haspopup="dialog"
            aria-expanded={menuOpen}
            className="md:hidden mb-5 inline-flex items-center gap-2 h-10 px-3.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm font-semibold text-slate-700 dark:text-slate-200 shadow-xs cursor-pointer"
          >
            <Menu className="w-4 h-4" aria-hidden="true" />
            Menu
          </button>
          <PageTransition>
            <Outlet />
          </PageTransition>
        </main>
      </div>
      <MobileSidebarDrawer isOpen={menuOpen} onClose={() => setMenuOpen(false)} label="Customer menu">
        <CustomerSidebar onNavigate={() => setMenuOpen(false)} />
      </MobileSidebarDrawer>
      <MobileNav />
    </div>
  );
};
