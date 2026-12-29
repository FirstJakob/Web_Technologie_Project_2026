import { DatePipe, TitleCasePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { Router, RouterLink } from '@angular/router';
import { EmptyState } from '../../../../commons/components/empty-state/empty-state';
import { ErrorState } from '../../../../commons/components/error-state/error-state';
import { LoadingState } from '../../../../commons/components/loading-state/loading-state';
import { toRequestState } from '../../../../commons/models/request-state';
import type { TicketSummary } from '../../client.models';
import { ClientService } from '../../client.service';

@Component({
  selector: 'app-my-tickets',
  imports: [DatePipe, TitleCasePipe, MatButtonModule, RouterLink, EmptyState, ErrorState, LoadingState],
  templateUrl: './my-tickets.html',
  styleUrl: './my-tickets.scss',
})
export class MyTickets {
  private readonly api = inject(ClientService);
  private readonly router = inject(Router);
  protected readonly tickets = toRequestState<TicketSummary[]>(() => this.api.url('tickets'));

  protected openTicket(id: number, event: MouseEvent): void {
    if (event.defaultPrevented || (event.target instanceof Element && event.target.closest('a'))) {
      return;
    }
    void this.router.navigate(['/client/tickets', id]);
  }
}
