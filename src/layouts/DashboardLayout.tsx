import React, { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  LayoutDashboard,
  CalendarCheck,
  Building2,
  Clock,
  Users,
  FileChartColumn,
  Shield,
  Rocket,
  User,
  Bell,
  Hotel,
  LogOut,
  Menu,
  X,
  ExternalLink,
  ChevronRight,
  Utensils,
} from 'lucide-react';

interface SidebarItem {
  name: string;
  path: string;
  icon: React.ElementType;
  roleLevel: number;
  description: string;
}

const SIDEBAR_REGISTRY: Record<'operations' | 'management' | 'admin', SidebarItem[]> = {
  operations: [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard, roleLevel: 10, description: 'Executive Overview' },
    { name: 'Bookings', path: '/bookings', icon: CalendarCheck, roleLevel: 10, description: 'Manage Guest Bookings' },
    { name: 'Properties', path: '/properties', icon: Building2, roleLevel: 50, description: 'Manage Rooms & Suites' },
    { name: 'Reservations', path: '/reservations', icon: Clock, roleLevel: 10, description: 'Table & Venue Reservations' },
  ],
  management: [
    { name: 'Shifts', path: '/shifts', icon: Clock, roleLevel: 50, description: 'Shift Management' },
    { name: 'Staff', path: '/staff', icon: Users, roleLevel: 80, description: 'Staff Profiles' },
    { name: 'Reports', path: '/reports', icon: FileChartColumn, roleLevel: 80, description: 'Financial Reports' },
  ],
  admin: [
    { name: 'Roles', path: '/roles', icon: Shield, roleLevel: 80, description: 'Roles & Permissions' },
    { name: 'Onboarding', path: '/onboarding', icon: Rocket, roleLevel: 100, description: 'Genesis Setup' },
    { name: 'Profile', path: '/profile', icon: User, roleLevel: 10, description: 'Your Profile' },
    { name: 'Notifications', path: '/notifications', icon: Bell, roleLevel: 10, description: 'System Alerts' },
  ],
};

export const DashboardLayout: React.FC = () => {
  const { user, roleLevel, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const filterItems = (items: SidebarItem[]) => items.filter((item) => roleLevel >= item.roleLevel);

  return (
    <div className="min-h-screen bg-[#020617] text-white flex flex-col md:flex-row font-inter">
      {/* Mobile Top Navbar */}
      <div className="md:hidden bg-slate-900 border-b border-slate-800 p-4 flex justify-between items-center sticky top-0 z-40">
        <div className="flex items-center gap-2">
          <Hotel className="h-6 w-6 text-[#C46210]" />
          <span className="font-montserrat font-bold text-base text-white">TELSO ASABA</span>
        </div>
        <button onClick={() => setMobileOpen(!mobileOpen)} className="p-2 text-gray-300">
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Desktop & Responsive Sidebar */}
      <aside
        className={`fixed md:sticky top-0 z-30 h-screen w-64 bg-slate-900/95 border-r border-slate-800 flex flex-col justify-between p-4 transition-transform duration-300 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="space-y-6 overflow-y-auto">
          {/* Brand Header */}
          <div className="p-2 border-b border-slate-800 pb-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#C46210] to-[#9A4D0A] flex items-center justify-center text-white font-bold shadow-md">
                <Hotel className="h-5 w-5" />
              </div>
              <div>
                <span className="font-montserrat font-extrabold text-sm text-white block">TELSO HOTEL</span>
                <span className="font-montserrat text-[9px] uppercase tracking-widest text-[#C46210] font-bold block">
                  ASABA OPERATIONAL ENGINE
                </span>
              </div>
            </Link>
          </div>

          {/* User Profile Badge */}
          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
            <div className="flex items-center justify-between">
              <span className="text-xs font-montserrat font-bold text-white truncate">{user?.first_name} {user?.last_name}</span>
              <Badge variant="default" className="text-[10px]">L{roleLevel}</Badge>
            </div>
            <p className="text-[11px] text-gray-400 font-inter truncate mt-0.5">{user?.email}</p>
          </div>

          {/* Navigation Category Groups */}
          <div className="space-y-6">
            {/* Operations Group */}
            <div>
              <p className="text-[10px] font-montserrat uppercase tracking-[0.25em] text-[#C46210] font-bold px-2 mb-2">
                Operations
              </p>
              <div className="space-y-1">
                {filterItems(SIDEBAR_REGISTRY.operations).map((item) => {
                  const isActive = location.pathname === item.path;
                  const Icon = item.icon;

                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-montserrat font-semibold transition-all ${
                        isActive
                          ? 'bg-[#C46210] text-white shadow-md shadow-[#C46210]/20'
                          : 'text-gray-400 hover:text-white hover:bg-slate-800'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon className="h-4 w-4" />
                        <span>{item.name}</span>
                      </div>
                      {isActive && <ChevronRight className="h-3.5 w-3.5" />}
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Management Group */}
            {filterItems(SIDEBAR_REGISTRY.management).length > 0 && (
              <div>
                <p className="text-[10px] font-montserrat uppercase tracking-[0.25em] text-gray-500 font-bold px-2 mb-2">
                  Management
                </p>
                <div className="space-y-1">
                  {filterItems(SIDEBAR_REGISTRY.management).map((item) => {
                    const isActive = location.pathname === item.path;
                    const Icon = item.icon;

                    return (
                      <Link
                        key={item.path}
                        to={item.path}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-montserrat font-semibold transition-all ${
                          isActive
                            ? 'bg-[#C46210] text-white shadow-md shadow-[#C46210]/20'
                            : 'text-gray-400 hover:text-white hover:bg-slate-800'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <Icon className="h-4 w-4" />
                          <span>{item.name}</span>
                        </div>
                        {isActive && <ChevronRight className="h-3.5 w-3.5" />}
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Admin Group */}
            <div>
              <p className="text-[10px] font-montserrat uppercase tracking-[0.25em] text-gray-500 font-bold px-2 mb-2">
                Administration
              </p>
              <div className="space-y-1">
                {filterItems(SIDEBAR_REGISTRY.admin).map((item) => {
                  const isActive = location.pathname === item.path;
                  const Icon = item.icon;

                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-montserrat font-semibold transition-all ${
                        isActive
                          ? 'bg-[#C46210] text-white shadow-md shadow-[#C46210]/20'
                          : 'text-gray-400 hover:text-white hover:bg-slate-800'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon className="h-4 w-4" />
                        <span>{item.name}</span>
                      </div>
                      {isActive && <ChevronRight className="h-3.5 w-3.5" />}
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-4 border-t border-slate-800 space-y-2">
          <Link
            to="/menus"
            className="flex items-center justify-center gap-2 w-full py-2 px-3 rounded-xl bg-[#25D366]/20 border border-[#25D366]/40 text-[#25D366] text-xs font-montserrat font-bold hover:bg-[#25D366]/30 transition-all"
          >
            <Utensils className="h-3.5 w-3.5" /> WhatsApp Menu
          </Link>

          <Link
            to="/"
            className="flex items-center justify-between px-3 py-2 rounded-xl text-xs text-gray-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <span>Public Storefront</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>

          <button
            onClick={logout}
            className="flex items-center justify-between w-full px-3 py-2 rounded-xl text-xs text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
          >
            <span>Sign Out</span>
            <LogOut className="h-3.5 w-3.5" />
          </button>
        </div>
      </aside>

      {/* Main Content Pane */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="hidden md:flex h-16 bg-slate-900/80 border-b border-slate-800 px-8 items-center justify-between sticky top-0 z-20 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <span className="font-montserrat text-xs uppercase tracking-wider text-gray-400">CARSS Certified Operations</span>
            <span className="text-gray-700">•</span>
            <span className="font-montserrat font-bold text-sm text-white">Telso Hotel Asaba</span>
          </div>

          <div className="flex items-center gap-4">
            <Badge variant="success" className="text-xs">
              Live Realtime Supabase SSOT
            </Badge>

            <Link to="/" className="text-xs text-gray-300 hover:text-white flex items-center gap-1 font-montserrat">
              View Site <ExternalLink className="h-3.5 w-3.5" />
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 md:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
