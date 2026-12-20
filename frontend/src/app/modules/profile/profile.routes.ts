import { Routes } from '@angular/router';
import { Placeholder } from '../../commons/components/placeholder/placeholder';

export default [
  {
    path: '',
    title: 'Profile',
    component: Placeholder,
    data: { description: 'View and update your account details.' },
  },
] satisfies Routes;
