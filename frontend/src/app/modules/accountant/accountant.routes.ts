import { Routes } from '@angular/router';
import { Placeholder } from '../../commons/components/placeholder/placeholder';

export default [
  {
    path: '',
    title: 'Accountant',
    component: Placeholder,
    data: { description: 'Review service costs and prepare reports.' },
  },
] satisfies Routes;
