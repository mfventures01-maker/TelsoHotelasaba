import React, { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { PublicLayout } from '@/layouts/PublicLayout';
import { DashboardLayout } from '@/layouts/DashboardLayout';
import { OnboardingLayout } from '@/layouts/OnboardingLayout';
import { AuthenticatedLayout } from '@/layouts/AuthenticatedLayout';
import { RouteGuard } from '@/components/RouteGuard';
import { LoadingSpinner } from '@/components/LoadingSpinner';

const CustomerHomepage = lazy(() => import('@/pages/CustomerHomepage').then(m => ({ default: m.CustomerHomepage })));
const Menus = lazy(() => import('@/pages/Menus').then(m => ({ default: m.Menus })));
const Dashboard = lazy(() => import('@/pages/Dashboard').then(m => ({ default: m.Dashboard })));
const SuperAdminDashboard = lazy(() => import('@/pages/SuperAdminDashboard').then(m => ({ default: m.SuperAdminDashboard })));
const Bookings = lazy(() => import('@/pages/Bookings').then(m => ({ default: m.Bookings })));
const Properties = lazy(() => import('@/pages/Properties').then(m => ({ default: m.Properties })));
const Reservations = lazy(() => import('@/pages/Reservations').then(m => ({ default: m.Reservations })));
const Staff = lazy(() => import('@/pages/Staff').then(m => ({ default: m.Staff })));
const Roles = lazy(() => import('@/pages/Roles').then(m => ({ default: m.Roles })));
const Shifts = lazy(() => import('@/pages/Shifts').then(m => ({ default: m.Shifts })));
const Reports = lazy(() => import('@/pages/Reports').then(m => ({ default: m.Reports })));
const Onboarding = lazy(() => import('@/pages/Onboarding').then(m => ({ default: m.Onboarding })));
const Profile = lazy(() => import('@/pages/Profile').then(m => ({ default: m.Profile })));
const Notifications = lazy(() => import('@/pages/Notifications').then(m => ({ default: m.Notifications })));

const withSuspense = (Component: React.ComponentType) => (
  <Suspense fallback={<LoadingSpinner />}>
    <Component />
  </Suspense>
);

export const AppRoutes: React.FC = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={withSuspense(CustomerHomepage)} />
        <Route path="/menus" element={withSuspense(Menus)} />
      </Route>

      {/* Authenticated Routes */}
      <Route element={<AuthenticatedLayout />}>
        <Route path="/profile" element={withSuspense(Profile)} />
        <Route path="/notifications" element={withSuspense(Notifications)} />
      </Route>

      {/* Staff+ Routes (role_level >= 10) */}
      <Route element={<RouteGuard requiredLevel="staff" />}>
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={withSuspense(Dashboard)} />
          <Route path="/bookings" element={withSuspense(Bookings)} />
          <Route path="/reservations" element={withSuspense(Reservations)} />
        </Route>
      </Route>

      {/* Manager+ Routes (role_level >= 50) */}
      <Route element={<RouteGuard requiredLevel="manager" />}>
        <Route element={<DashboardLayout />}>
          <Route path="/shifts" element={withSuspense(Shifts)} />
          <Route path="/properties" element={withSuspense(Properties)} />
        </Route>
      </Route>

      {/* CEO+ Routes (role_level >= 80) */}
      <Route element={<RouteGuard requiredLevel="ceo" />}>
        <Route element={<DashboardLayout />}>
          <Route path="/staff" element={withSuspense(Staff)} />
          <Route path="/roles" element={withSuspense(Roles)} />
          <Route path="/reports" element={withSuspense(Reports)} />
        </Route>
      </Route>

      {/* Superadmin Only Routes (role_level >= 100) */}
      <Route element={<RouteGuard requiredLevel="superadmin" />}>
        <Route element={<DashboardLayout />}>
          <Route path="/superadmin" element={withSuspense(SuperAdminDashboard)} />
        </Route>
        <Route element={<OnboardingLayout />}>
          <Route path="/onboarding" element={withSuspense(Onboarding)} />
        </Route>
      </Route>
    </Routes>
  );
};
