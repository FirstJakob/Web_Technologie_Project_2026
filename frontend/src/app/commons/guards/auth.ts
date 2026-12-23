import { inject } from '@angular/core';
import { Router } from '@angular/router';
import type { CanActivateFn } from '@angular/router';
import { roleHome } from '../models/auth';
import type { UserRole } from '../models/auth';
import { AuthService } from '../services/auth';

//route guards control navigation while the backend checks access
export const authGuard: CanActivateFn = (route) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const token = auth.getAccessToken();
  if (!token) {
    return router.createUrlTree(['/login']);
  }

  const user = auth.user();
  if (!user) {
    return router.createUrlTree(['/login']);
  }

  const requiredRole = route.data['role'] as UserRole | undefined;
  if (requiredRole && requiredRole !== user.role) {
    return router.createUrlTree([roleHome[user.role]]);
  }

  return true;
};

export const guestGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const token = auth.getAccessToken();
  const user = auth.user();
  if (token && user) {
    return router.createUrlTree([roleHome[user.role]]);
  }

  return true;
};
