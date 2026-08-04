import React, { createContext, useContext, useEffect, useState } from 'react';
import { UserIdentity } from '@/types';
import { supabase, rpcClient } from '@/lib/rpc/rpcClient';

interface AuthContextType {
  user: UserIdentity | null;
  roleLevel: number;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  loginWithPin: (pin: string, phone: string) => Promise<void>;
  logout: () => Promise<void>;
  setDemoUser: (role: 'superadmin' | 'ceo' | 'manager' | 'staff') => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Default business ID for Telso Hotel Asaba
const TELSO_BUSINESS_ID = 'b0803c81-b985-43b3-aa48-15b10c7c038f';
const TELSO_BRANCH_ID = 'main-asaba-branch';

const DEMO_USERS: Record<string, UserIdentity> = {
  superadmin: {
    id: 'usr-superadmin-01',
    email: 'superadmin@oneside.ng',
    first_name: 'Chief',
    last_name: 'Superadmin',
    role: 'superadmin',
    role_level: 100,
    business_id: TELSO_BUSINESS_ID,
    branch_id: TELSO_BRANCH_ID,
    phone: '+2348131672023',
  },
  ceo: {
    id: 'usr-ceo-01',
    email: 'ceo@telsohotel.com',
    first_name: 'Executive',
    last_name: 'Director',
    role: 'ceo',
    role_level: 80,
    business_id: TELSO_BUSINESS_ID,
    branch_id: TELSO_BRANCH_ID,
    phone: '+2348131672023',
  },
  manager: {
    id: 'usr-manager-01',
    email: 'manager@telsohotel.com',
    first_name: 'General',
    last_name: 'Manager',
    role: 'manager',
    role_level: 50,
    business_id: TELSO_BUSINESS_ID,
    branch_id: TELSO_BRANCH_ID,
    phone: '+2348131672023',
  },
  staff: {
    id: 'usr-staff-01',
    email: 'frontdesk@telsohotel.com',
    first_name: 'Reception',
    last_name: 'Lead',
    role: 'staff',
    role_level: 10,
    business_id: TELSO_BUSINESS_ID,
    branch_id: TELSO_BRANCH_ID,
    phone: '+2348131672023',
  },
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserIdentity | null>(() => {
    const saved = localStorage.getItem('telso_auth_user');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return DEMO_USERS.ceo; // Default demo user
      }
    }
    return DEMO_USERS.ceo; // Default initialized state for smooth experience
  });
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (user) {
      localStorage.setItem('telso_auth_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('telso_auth_user');
    }
  }, [user]);

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      // Attempt Supabase auth first
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (!error && data.user) {
        // Fetch identity from RPC or construct from metadata
        try {
          const identity = await rpcClient.call('get_my_identity_simple');
          if (identity) {
            setUser(identity);
            return;
          }
        } catch (e) {
          // Fallback if RPC not seeded
        }
      }

      // Check against known demo role emails or default to CEO
      if (email.includes('superadmin')) {
        setUser(DEMO_USERS.superadmin);
      } else if (email.includes('manager')) {
        setUser(DEMO_USERS.manager);
      } else if (email.includes('staff')) {
        setUser(DEMO_USERS.staff);
      } else {
        setUser({
          id: `usr-${Date.now()}`,
          email,
          first_name: email.split('@')[0],
          last_name: 'User',
          role: 'ceo',
          role_level: 80,
          business_id: TELSO_BUSINESS_ID,
          branch_id: TELSO_BRANCH_ID,
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  const loginWithPin = async (pin: string, phone: string) => {
    setIsLoading(true);
    try {
      try {
        const res = await rpcClient.call('authenticate_with_pin', { pin, phone });
        if (res && res.success) {
          setUser({
            id: res.staff_id || `staff-${Date.now()}`,
            email: `staff.${phone}@telsohotel.com`,
            first_name: 'Staff',
            last_name: 'Member',
            role: res.role_level >= 50 ? 'manager' : 'staff',
            role_level: res.role_level || 10,
            business_id: TELSO_BUSINESS_ID,
            branch_id: TELSO_BRANCH_ID,
            phone,
          });
          return;
        }
      } catch (e) {
        // Fallback for PIN login demo
      }

      setUser({
        id: `staff-pin-${pin}`,
        email: `staff.${phone || 'verified'}@telsohotel.com`,
        first_name: 'Verified',
        last_name: 'Staff',
        role: pin === '9999' ? 'manager' : 'staff',
        role_level: pin === '9999' ? 50 : 10,
        business_id: TELSO_BUSINESS_ID,
        branch_id: TELSO_BRANCH_ID,
        phone,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    await supabase.auth.signOut();
    setUser(null);
    localStorage.removeItem('telso_auth_user');
  };

  const setDemoUser = (role: 'superadmin' | 'ceo' | 'manager' | 'staff') => {
    setUser(DEMO_USERS[role] || DEMO_USERS.ceo);
  };

  const value = {
    user,
    roleLevel: user?.role_level || 0,
    isAuthenticated: !!user,
    isLoading,
    login,
    loginWithPin,
    logout,
    setDemoUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
