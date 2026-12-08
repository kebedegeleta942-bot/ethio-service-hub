import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import { AuthProvider } from './context/AuthContext';
import { DataProvider } from './context/DataContext';
import { ToastProvider } from './context/ToastContext';

// Layouts
import { PublicLayout } from './layouts/PublicLayout';
import { CustomerLayout } from './layouts/CustomerLayout';
import { ProviderLayout } from './layouts/ProviderLayout';
import { AdminLayout } from './layouts/AdminLayout';

// Public Pages
import { HomePage } from './pages/public/HomePage';
import { ServicesPage } from './pages/public/ServicesPage';
import { CategoryDetailPage } from './pages/public/CategoryDetailPage';
import { ProvidersPage } from './pages/public/ProvidersPage';
import { ProviderDetailPage } from './pages/public/ProviderDetailPage';
import { HowItWorksPage } from './pages/public/HowItWorksPage';
import { AboutPage } from './pages/public/AboutPage';
import { ContactPage } from './pages/public/ContactPage';
import { BecomeProviderPage } from './pages/public/BecomeProviderPage';
import { LoginPage } from './pages/auth/LoginPage';
import { RegisterPage } from './pages/auth/RegisterPage';
import { ForgotPasswordPage } from './pages/auth/ForgotPasswordPage';

// Customer Pages
import { CustomerDashboardPage } from './pages/customer/CustomerDashboardPage';
import { CustomerBookingsPage } from './pages/customer/CustomerBookingsPage';
import { CustomerFavoritesPage } from './pages/customer/CustomerFavoritesPage';
import { CustomerMessagesPage } from './pages/customer/CustomerMessagesPage';
import { CustomerNotificationsPage } from './pages/customer/CustomerNotificationsPage';
import { CustomerReviewsPage } from './pages/customer/CustomerReviewsPage';
import { CustomerProfilePage } from './pages/customer/CustomerProfilePage';
import { CustomerSettingsPage } from './pages/customer/CustomerSettingsPage';

// Provider Pages
import { ProviderDashboardPage } from './pages/provider/ProviderDashboardPage';
import { ProviderRequestsPage } from './pages/provider/ProviderRequestsPage';
import { ProviderBookingsPage } from './pages/provider/ProviderBookingsPage';
import { ProviderServicesPage } from './pages/provider/ProviderServicesPage';
import { ProviderPortfolioPage } from './pages/provider/ProviderPortfolioPage';
import { ProviderMessagesPage } from './pages/provider/ProviderMessagesPage';
import { ProviderReviewsPage } from './pages/provider/ProviderReviewsPage';
import { ProviderEarningsPage } from './pages/provider/ProviderEarningsPage';
import { ProviderAnalyticsPage } from './pages/provider/ProviderAnalyticsPage';
import { ProviderProfilePage } from './pages/provider/ProviderProfilePage';
import { ProviderSettingsPage } from './pages/provider/ProviderSettingsPage';

// Admin Pages
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { AdminUsersPage } from './pages/admin/AdminUsersPage';
import { AdminProvidersPage } from './pages/admin/AdminProvidersPage';
import { AdminBusinessesPage } from './pages/admin/AdminBusinessesPage';
import { AdminCategoriesPage } from './pages/admin/AdminCategoriesPage';
import { AdminServicesPage } from './pages/admin/AdminServicesPage';
import { AdminBookingsPage } from './pages/admin/AdminBookingsPage';
import { AdminVerificationsPage } from './pages/admin/AdminVerificationsPage';
import { AdminReviewsPage } from './pages/admin/AdminReviewsPage';
import { AdminComplaintsPage } from './pages/admin/AdminComplaintsPage';
import { AdminAnalyticsPage } from './pages/admin/AdminAnalyticsPage';
import { AdminSettingsPage } from './pages/admin/AdminSettingsPage';

// 404
import { NotFoundPage } from './pages/NotFoundPage';

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <DataProvider>
            <ToastProvider>
              <BrowserRouter>
                <Routes>
                  {/* Public Routes */}
                  <Route element={<PublicLayout />}>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/services" element={<ServicesPage />} />
                    <Route path="/services/:category" element={<CategoryDetailPage />} />
                    <Route path="/providers" element={<ProvidersPage />} />
                    <Route path="/providers/:id" element={<ProviderDetailPage />} />
                    <Route path="/how-it-works" element={<HowItWorksPage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/contact" element={<ContactPage />} />
                    <Route path="/become-provider" element={<BecomeProviderPage />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />
                    <Route path="/forgot-password" element={<ForgotPasswordPage />} />
                    <Route path="*" element={<NotFoundPage />} />
                  </Route>

                  {/* Customer Dashboard Routes */}
                  <Route path="/dashboard" element={<CustomerLayout />}>
                    <Route index element={<CustomerDashboardPage />} />
                    <Route path="bookings" element={<CustomerBookingsPage />} />
                    <Route path="favorites" element={<CustomerFavoritesPage />} />
                    <Route path="messages" element={<CustomerMessagesPage />} />
                    <Route path="notifications" element={<CustomerNotificationsPage />} />
                    <Route path="reviews" element={<CustomerReviewsPage />} />
                    <Route path="profile" element={<CustomerProfilePage />} />
                    <Route path="settings" element={<CustomerSettingsPage />} />
                  </Route>

                  {/* Provider Dashboard Routes */}
                  <Route path="/provider" element={<ProviderLayout />}>
                    <Route index element={<Navigate to="/provider/dashboard" replace />} />
                    <Route path="dashboard" element={<ProviderDashboardPage />} />
                    <Route path="requests" element={<ProviderRequestsPage />} />
                    <Route path="bookings" element={<ProviderBookingsPage />} />
                    <Route path="services" element={<ProviderServicesPage />} />
                    <Route path="portfolio" element={<ProviderPortfolioPage />} />
                    <Route path="messages" element={<ProviderMessagesPage />} />
                    <Route path="reviews" element={<ProviderReviewsPage />} />
                    <Route path="earnings" element={<ProviderEarningsPage />} />
                    <Route path="analytics" element={<ProviderAnalyticsPage />} />
                    <Route path="profile" element={<ProviderProfilePage />} />
                    <Route path="settings" element={<ProviderSettingsPage />} />
                  </Route>

                  {/* Admin Dashboard Routes */}
                  <Route path="/admin" element={<AdminLayout />}>
                    <Route index element={<AdminDashboardPage />} />
                    <Route path="users" element={<AdminUsersPage />} />
                    <Route path="providers" element={<AdminProvidersPage />} />
                    <Route path="businesses" element={<AdminBusinessesPage />} />
                    <Route path="categories" element={<AdminCategoriesPage />} />
                    <Route path="services" element={<AdminServicesPage />} />
                    <Route path="bookings" element={<AdminBookingsPage />} />
                    <Route path="verifications" element={<AdminVerificationsPage />} />
                    <Route path="reviews" element={<AdminReviewsPage />} />
                    <Route path="complaints" element={<AdminComplaintsPage />} />
                    <Route path="analytics" element={<AdminAnalyticsPage />} />
                    <Route path="settings" element={<AdminSettingsPage />} />
                  </Route>
                </Routes>
              </BrowserRouter>
            </ToastProvider>
          </DataProvider>
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
