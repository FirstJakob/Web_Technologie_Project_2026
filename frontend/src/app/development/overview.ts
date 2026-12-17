import { Component } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { accountLinks, roleLinks } from './links';

@Component({
  selector: 'app-overview',
  imports: [MatIcon, RouterLink],
  templateUrl: './overview.html',
  styleUrl: './overview.scss',
})
export class Overview {
  protected readonly roles = roleLinks;
  protected readonly accounts = accountLinks;
}
