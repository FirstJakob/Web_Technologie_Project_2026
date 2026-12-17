import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { accountLinks, roleLinks } from './links';

@Component({
  selector: 'app-overview',
  imports: [RouterLink],
  templateUrl: './overview.html',
})
export class Overview {
  protected readonly roles = roleLinks;
  protected readonly accounts = accountLinks;
}
