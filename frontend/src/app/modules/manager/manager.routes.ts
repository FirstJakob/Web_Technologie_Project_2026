import { Routes } from '@angular/router';
import { Placeholder } from '../../commons/components/placeholder/placeholder';

export default [
  {
    path: '',
    title: 'Manager',
    component: Placeholder,
    data: { description: 'Manage team members and oversee ticket assignments.' },
  },
] satisfies Routes;
