import { Router } from 'express';
import type { UserRole } from '../domains/user/user.ts';
import { requireRole } from '../middleware/authentication.ts';

export const roleSessionRouter = Router({ mergeParams: true });
const roles: { path: string; role: UserRole }[] = [
  { path: 'client', role: 'CLIENT' },
  { path: 'manager', role: 'MANAGER' },
  { path: 'service-owner', role: 'SERVICE_OWNER' },
  { path: 'accountant', role: 'ACCOUNTANT' },
];

//temporary endpoints for checking role and tenant access
for (const { path, role } of roles) {
  roleSessionRouter.get(`/${path}/session`, requireRole(role), (request, response) => {
    response.setHeader('Cache-Control', 'no-store');
    response.json({ user: request.auth });
  });
}
