import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { roleLevels, RoleLevelName } from '@/lib/auth/roleGuard';
import { AccessDenied } from './AccessDenied';

interface RouteGuardProps {
  requiredLevel: RoleLevelName;
}

export const RouteGuard: React.FC<RouteGuardProps> = ({ requiredLevel }) => {
  const { isAuthenticated, roleLevel, user } = useAuth();

  if (!isAuthenticated) {
    return <AccessDenied message="Authentication required. Please click the floating shield icon at bottom right to log in." requiredLevel={requiredLevel.toUpperCase()} />;
  }

  const targetLevel = roleLevels[requiredLevel] || 10;

  if (roleLevel < targetLevel) {
    return (
      <AccessDenied
        message={`Your current role (${user?.role || 'Guest'}, Level ${roleLevel}) does not meet the minimum level required for this module.`}
        requiredLevel={`${requiredLevel.toUpperCase()} (Level ${targetLevel})`}
      />
    );
  }

  return <Outlet />;
};
