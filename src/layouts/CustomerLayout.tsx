import React from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import { Navbar } from '../components/layout/Navbar';
import { CustomerSidebar } from '../components/layout/CustomerSidebar';
import { MobileNav } from '../components/layout/MobileNav';
import { RoleSwitcher } from '../components/common/RoleSwitcher';
import { useAuth } from '../context/AuthContext';

export const CustomerLayout: React.FC = () => {
  const { user, isAuthenticated } = useAuth();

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
      <RoleSwitcher />
      <Navbar />
      <div className="flex-1 flex max-w-7xl w-full mx-auto pb-16 md:pb-0">
        <div className="hidden md:block">
          <CustomerSidebar />
        </div>
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-x-hidden">
          <Outlet />
        </main>
      </div>
      <MobileNav />
    </div>
  );
};
