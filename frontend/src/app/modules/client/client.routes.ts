import { Routes } from '@angular/router';
import { Placeholder } from '../../commons/components/placeholder/placeholder';

export default [
  {
    path: '',
    title: 'Client',
    component: Placeholder,
    data: { description: 'Browse services, open tickets and track requests.' },
  },
] satisfies Routes;
