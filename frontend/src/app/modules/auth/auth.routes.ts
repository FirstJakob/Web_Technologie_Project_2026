import { Routes } from '@angular/router';
import { Placeholder } from '../../commons/components/placeholder/placeholder';
import { guestGuard } from '../../commons/guards/auth';

export const authRoutes: Routes = [
  {
    path: 'login',
    title: 'Login',
    canActivate: [guestGuard],
    loadComponent: () => import('./pages/login/login').then((module) => module.Login),
  },
  {
    path: 'register',
    title: 'Registration',
    component: Placeholder,
    data: { description: 'Create an account on the service platform.' },
  },
  {
    path: 'forgot-password',
    title: 'Forgot password',
    component: Placeholder,
    data: { description: 'Request a link to reset your password.' },
  },
  {
    path: 'reset-password',
    title: 'Reset password',
    component: Placeholder,
    data: { description: 'Choose a new password with your reset link.' },
  },
];
