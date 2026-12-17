import { Routes } from '@angular/router';
import { Placeholder } from '../../commons/components/placeholder/placeholder';

export const authRoutes: Routes = [
  {
    path: 'login',
    title: 'Login',
    component: Placeholder,
    data: { description: 'Sign in to access your workspace.' },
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
