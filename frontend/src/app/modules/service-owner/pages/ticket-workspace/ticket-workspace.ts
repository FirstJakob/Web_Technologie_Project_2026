import { Component, computed, inject, linkedSignal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { InboxControls } from '../../components/inbox-controls/inbox-controls';
import { TicketDetails } from '../../components/ticket-details/ticket-details';
import { TicketInbox } from '../../components/ticket-inbox/ticket-inbox';
import { Ticket } from '../../models/ticket.model';
import { ServiceOwnerService } from '../../service-owner.service';
import { defaultFilters, filterTickets } from '../../ticket-filters';

@Component({
  selector: 'app-ticket-workspace',
  imports: [InboxControls, TicketInbox, TicketDetails],
  templateUrl: './ticket-workspace.html',
  styleUrl: './ticket-workspace.scss',
})
export class TicketWorkspace {
  protected readonly tickets = toSignal(inject(ServiceOwnerService).getTickets(), {
    initialValue: [],
  });
  private readonly query = toSignal(inject(ActivatedRoute).queryParamMap, { requireSync: true });
  protected readonly filters = linkedSignal(() => ({
    ...defaultFilters,
    status: this.query().get('status') ?? '',
  }));

  protected readonly visibleTickets = computed(() => filterTickets(this.tickets(), this.filters()));

  protected readonly selectedTicket = linkedSignal<readonly Ticket[], Ticket | undefined>({
    source: this.visibleTickets,
    computation: (tickets, previous) =>
      tickets.find(ticket => ticket.id === previous?.value?.id) ?? tickets[0],
  });
}
