import { Routes } from '@angular/router';
import { Placeholder } from '../../commons/components/placeholder/placeholder';

export default [
  {
    path: '',
    title: 'Service Owner',
    component: Placeholder,
    data: { description: 'Manage service offerings and review incoming requests.' },
  },
] satisfies Routes;
