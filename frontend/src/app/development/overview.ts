import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatIcon } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { HealthService } from '../commons/services/health';
import { accountLinks, roleLinks } from './links';

@Component({
  selector: 'app-overview',
  imports: [MatIcon, RouterLink],
  templateUrl: './overview.html',
  styleUrl: './overview.scss',
})
export class Overview {
  protected readonly available = toSignal(inject(HealthService).check());
  protected readonly roles = roleLinks;
  protected readonly accounts = accountLinks;
}
