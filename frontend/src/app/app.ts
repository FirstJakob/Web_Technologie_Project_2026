import { Component, computed, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { roleLinks } from './development/links';
import { Navbar } from './layout/navbar/navbar';
import { AuthService } from './commons/services/auth';
import { roleHome } from './commons/models/auth';

@Component({
  selector: 'app-root',
  imports: [Navbar, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly auth = inject(AuthService);
  protected readonly links = computed(() => {
    const user = this.auth.user();
    const links = [{ path: '/', label: 'Overview' }];

    if (!user) {
      links.push({ path: '/login', label: 'Login' });
      return links;
    }

    if (user.role === 'CLIENT') {
      links.push(
        { path: '/client/services', label: 'New Service' },
        { path: '/client/tickets', label: 'My Tickets' },
      );
      return links;
    }

    const homePath = roleHome[user.role];
    for (const link of roleLinks) {
      if (link.path === homePath) {
        links.push(link);
      }
    }

    return links;
  });
}
