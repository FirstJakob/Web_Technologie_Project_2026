import { Routes } from '@angular/router';
import { MyTickets } from './pages/my-tickets/my-tickets';
import { ServiceBrowser } from './pages/service-browser/service-browser';
import { ServiceDetails } from './pages/service-details/service-details';
import { TicketDetails } from './pages/ticket-details/ticket-details';

export default [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'services',
  },
  {
    path: 'services',
    title: 'New Service',
    component: ServiceBrowser,
  },
  {
    path: 'services/:serviceId',
    title: 'Service details',
    component: ServiceDetails,
  },
  {
    path: 'tickets',
    title: 'My Tickets',
    component: MyTickets,
  },
  {
    path: 'tickets/:ticketId',
    title: 'Ticket details',
    component: TicketDetails,
  },
] satisfies Routes;
