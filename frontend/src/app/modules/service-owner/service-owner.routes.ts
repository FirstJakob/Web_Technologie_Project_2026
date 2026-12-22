import { Routes } from '@angular/router';
import { TicketWorkspace } from './pages/ticket-workspace/ticket-workspace';

export default [
  {
    path: '',
    title: 'Service Owner',
    component: TicketWorkspace,
  },
] satisfies Routes;
