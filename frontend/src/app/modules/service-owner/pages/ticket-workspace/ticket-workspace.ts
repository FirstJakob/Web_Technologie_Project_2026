import { Component, computed, inject, linkedSignal, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { InboxControls } from '../../components/inbox-controls/inbox-controls';
import { TicketDetails } from '../../components/ticket-details/ticket-details';
import { TicketInbox } from '../../components/ticket-inbox/ticket-inbox';
import { Ticket } from '../../models/ticket.model';
import { ServiceOwnerService } from '../../service-owner.service';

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
  protected readonly search = signal('');
  protected readonly visibleTickets = computed(() => {
    const query = this.search().trim().toLowerCase();
    return this.tickets().filter(ticket =>
      `#${ticket.id}`.includes(query) || ticket.title.toLowerCase().includes(query)
    );
  });

  protected readonly selectedTicket = linkedSignal<readonly Ticket[], Ticket | undefined>({
    source: this.visibleTickets,
    computation: (tickets, previous) =>
      tickets.find(ticket => ticket.id === previous?.value?.id) ?? tickets[0],
  });
}
