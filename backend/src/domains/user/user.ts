export const userRoles = ['CLIENT', 'MANAGER', 'SERVICE_OWNER', 'ACCOUNTANT'] as const;
export type UserRole = typeof userRoles[number];

export interface AuthUser {
  id: number;
  tenantId: number;
  name: string;
  email: string;
  role: UserRole;
}

export interface StoredUser extends AuthUser {
  passwordHash: string;
}

export interface Tenant {
  id: number;
  name: string;
}

export function isUserRole(value: unknown): value is UserRole {
  return userRoles.some((role) => role === value);
}

export function publicUser(user: StoredUser): AuthUser {
  return {
    id: user.id,
    tenantId: user.tenantId,
    name: user.name,
    email: user.email,
    role: user.role,
  };
}
