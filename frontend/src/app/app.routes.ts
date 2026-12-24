import { Routes } from '@angular/router';
import { Placeholder } from './commons/components/placeholder/placeholder';
import { Overview } from './development/overview';
import { authRoutes } from './modules/auth/auth.routes';
import { authGuard } from './commons/guards/auth';

export const routes: Routes = [
  { path: '', title: 'Development overview', component: Overview },
  ...authRoutes,
  {
    path: 'client',
    canActivate: [authGuard],
    data: { role: 'CLIENT' },
    loadChildren: () => import('./modules/client/client.routes'),
  },
  {
    path: 'manager',
    canActivate: [authGuard],
    data: { role: 'MANAGER' },
    loadChildren: () => import('./modules/manager/manager.routes'),
  },
  {
    path: 'service-owner',
    canActivate: [authGuard],
    data: { role: 'SERVICE_OWNER' },
    loadChildren: () => import('./modules/service-owner/service-owner.routes'),
  },
  {
    path: 'accountant',
    canActivate: [authGuard],
    data: { role: 'ACCOUNTANT' },
    loadChildren: () => import('./modules/accountant/accountant.routes'),
  },
  {
    path: 'profile',
    canActivate: [authGuard],
    loadChildren: () => import('./modules/profile/profile.routes'),
  },
  {
    path: '**',
    title: 'Page not found',
    component: Placeholder,
    data: { description: 'The requested page does not exist.' },
  },
];
