import React, { useState } from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import { AdminHeader } from '../components/admin/AdminHeader';
import { AdminSidebar } from '../components/layout/AdminSidebar';
import { RoleSwitcher } from '../components/common/RoleSwitcher';
import { useAuth } from '../context/AuthContext';
import { SkipLink } from '../components/common/SkipLink';
import { PageTransition } from '../components/common/PageTransition';
import { MobileSidebarDrawer } from '../components/layout/MobileSidebarDrawer';

export const AdminLayout: React.FC = () => {
  const { user, isAuthenticated } = useAuth();
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  // Frontend route guard
  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }

  // Redirect if role is not admin
  if (user.role === 'provider') {
    return <Navigate to="/provider/dashboard" replace />;
  }
  if (user.role === 'customer') {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50/70 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      <SkipLink />
      {/* Active Persona Switcher */}
      <RoleSwitcher />

      {/* Admin Top Navigation */}
      <AdminHeader 
        onToggleMobileSidebar={() => setMobileDrawerOpen(prev => !prev)}
        isSidebarCollapsed={isSidebarCollapsed}
      />

      <div className="flex-1 flex w-full">
        {/* Desktop Sidebar */}
        <div className="hidden md:block shrink-0">
          <AdminSidebar
            isCollapsed={isSidebarCollapsed}
            onToggleCollapse={() => setIsSidebarCollapsed(prev => !prev)}
          />
        </div>

        {/* Mobile Sidebar Drawer */}
        <MobileSidebarDrawer
          isOpen={mobileDrawerOpen}
          onClose={() => setMobileDrawerOpen(false)}
          label="Admin menu"
        >
          <AdminSidebar
            isCollapsed={false}
            isMobileDrawer={true}
            onCloseMobileDrawer={() => setMobileDrawerOpen(false)}
          />
        </MobileSidebarDrawer>

        {/* Main Content Area */}
        <main id="main-content" tabIndex={-1} className="flex-1 p-4 sm:p-6 lg:p-8 overflow-x-hidden min-w-0 focus:outline-none">
          <div className="max-w-7xl mx-auto">
            <PageTransition>
              <Outlet />
            </PageTransition>
          </div>
        </main>
      </div>
    </div>
  );
};
