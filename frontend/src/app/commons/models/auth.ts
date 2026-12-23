export type UserRole = 'CLIENT' | 'MANAGER' | 'SERVICE_OWNER' | 'ACCOUNTANT';

export interface AuthUser {
  id: number;
  tenantId: number;
  name: string;
  email: string;
  role: UserRole;
}

export interface LoginResponse {
  accessToken: string;
  expiresAt: number;
  user: AuthUser;
}

export const roleHome: Record<UserRole, string> = {
  CLIENT: '/client',
  MANAGER: '/manager',
  SERVICE_OWNER: '/service-owner',
  ACCOUNTANT: '/accountant',
};
