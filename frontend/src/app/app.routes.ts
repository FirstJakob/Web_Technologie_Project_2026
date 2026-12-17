import { Routes } from '@angular/router';
import { Placeholder } from './commons/components/placeholder/placeholder';
import { Overview } from './development/overview';
import { authRoutes } from './modules/auth/auth.routes';

export const routes: Routes = [
  { path: '', title: 'Development overview', component: Overview },
  ...authRoutes,
  {
    path: 'client',
    loadChildren: () => import('./modules/client/client.routes'),
  },
  {
    path: 'manager',
    loadChildren: () => import('./modules/manager/manager.routes'),
  },
  {
    path: 'service-owner',
    loadChildren: () => import('./modules/service-owner/service-owner.routes'),
  },
  {
    path: 'accountant',
    loadChildren: () => import('./modules/accountant/accountant.routes'),
  },
  {
    path: 'profile',
    loadChildren: () => import('./modules/profile/profile.routes'),
  },
  {
    path: '**',
    title: 'Page not found',
    component: Placeholder,
    data: { description: 'The requested page does not exist.' },
  },
];
