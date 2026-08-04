import { UserIdentity } from '@/types';

export const roleLevels = {
  superadmin: 100,
  ceo: 80,
  manager: 50,
  staff: 10,
} as const;

export type RoleLevelName = keyof typeof roleLevels;

export const routePermissions: Record<string, number> = {
  // Superadmin only (role_level >= 100)
  '/onboarding': roleLevels.superadmin,
  '/superadmin': roleLevels.superadmin,

  // CEO and above (role_level >= 80)
  '/roles': roleLevels.ceo,
  '/staff': roleLevels.ceo,
  '/reports': roleLevels.ceo,

  // Manager and above (role_level >= 50)
  '/shifts': roleLevels.manager,
  '/properties': roleLevels.manager,

  // Staff and above (role_level >= 10)
  '/dashboard': roleLevels.staff,
  '/bookings': roleLevels.staff,
  '/reservations': roleLevels.staff,
  '/profile': roleLevels.staff,
  '/notifications': roleLevels.staff,
};

export const canAccessRoute = (route: string, userRoleLevel: number): boolean => {
  const requiredLevel = routePermissions[route];
  if (requiredLevel === undefined) return true; // Public route
  return userRoleLevel >= requiredLevel;
};

export const checkPermission = (user: UserIdentity | null, action: string): boolean => {
  if (!user) return false;

  const actionMap: Record<string, number> = {
    create_booking: roleLevels.staff,
    confirm_booking: roleLevels.manager,
    check_in_guest: roleLevels.staff,
    check_out_guest: roleLevels.staff,
    create_staff: roleLevels.ceo,
    assign_role: roleLevels.ceo,
    create_business: roleLevels.superadmin,
    complete_onboarding: roleLevels.superadmin,
    view_reports: roleLevels.ceo,
    manage_properties: roleLevels.manager,
    manage_shifts: roleLevels.manager,
    approve_shift: roleLevels.manager,
    void_order: roleLevels.manager,
  };

  const required = actionMap[action];
  if (!required) return true;
  return user.role_level >= required;
};
