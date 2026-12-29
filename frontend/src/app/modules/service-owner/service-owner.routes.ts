import { Routes } from '@angular/router';
import { PersonalDashboard } from './pages/personal-dashboard/personal-dashboard';
import { TicketWorkspace } from './pages/ticket-workspace/ticket-workspace';
import { ServiceOwner } from './service-owner';

export default [
  {
    path: '',
    component: ServiceOwner,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      { path: 'dashboard', title: 'Personal Dashboard', component: PersonalDashboard },
      { path: 'inbox', title: 'Ticket Inbox', component: TicketWorkspace },
    ],
  },
] satisfies Routes;
