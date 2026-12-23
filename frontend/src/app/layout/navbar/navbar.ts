import { Component, input, output, signal } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { RouterLink, RouterLinkActive } from '@angular/router';
import type { AuthUser } from '../../commons/models/auth';

@Component({
  selector: 'app-navbar',
  imports: [MatIcon, RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
  readonly links = input.required<readonly { path: string; label: string }[]>();
  readonly user = input<AuthUser | null>(null);
  readonly logout = output<void>();
  protected readonly expanded = signal(false);
}
