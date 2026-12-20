import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { roleLinks } from './development/links';
import { Navbar } from './layout/navbar/navbar';

@Component({
  selector: 'app-root',
  imports: [Navbar, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly links = [{ path: '/', label: 'Overview' }, ...roleLinks];
}
