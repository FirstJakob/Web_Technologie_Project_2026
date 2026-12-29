import { Component, computed, inject, linkedSignal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { EmptyState } from '../../../../commons/components/empty-state/empty-state';
import { ErrorState } from '../../../../commons/components/error-state/error-state';
import { LoadingState } from '../../../../commons/components/loading-state/loading-state';
import { InboxControls } from '../../components/inbox-controls/inbox-controls';
import { TicketDetails } from '../../components/ticket-details/ticket-details';
import { TicketInbox } from '../../components/ticket-inbox/ticket-inbox';
import { Ticket } from '../../models/ticket.model';
import { ServiceOwnerService } from '../../service-owner.service';
import { defaultFilters, filterTickets } from '../../ticket-filters';

@Component({
  selector: 'app-ticket-workspace',
  imports: [InboxControls, TicketInbox, TicketDetails, EmptyState, ErrorState, LoadingState],
  templateUrl: './ticket-workspace.html',
  styleUrl: './ticket-workspace.scss',
})
export class TicketWorkspace {
  private readonly service = inject(ServiceOwnerService);
  protected readonly tickets = this.service.tickets;
  private readonly query = toSignal(inject(ActivatedRoute).queryParamMap, { requireSync: true });
  protected readonly requestedId = computed(() => {
    const id = this.query().get('ticketId');
    if (id === null) return undefined;
    return /^\d+$/.test(id) ? Number(id) : 0;
  });

  protected readonly filters = linkedSignal(() => ({
    ...defaultFilters,
    status: this.requestedId() !== undefined ? '' : this.query().get('status') ?? '',
  }));

  protected readonly visibleTickets = computed(() => filterTickets(this.tickets(), this.filters()));

  protected readonly selectedTicket = linkedSignal<
    { tickets: Ticket[]; requestedId: number | undefined },
    Ticket | undefined
  >({
    source: () => ({ tickets: this.visibleTickets(), requestedId: this.requestedId() }),
    computation: ({ tickets, requestedId }, previous) => {
      // Der Direktlink gilt beim Öffnen. Danach bleibt die manuelle Auswahl erhalten.
      if (requestedId !== undefined && previous?.source.requestedId !== requestedId) {
        return tickets.find(ticket => ticket.id === requestedId);
      }
      return tickets.find(ticket => ticket.id === previous?.value?.id) ?? tickets[0];
    },
  });

  protected readonly details = this.service.details(computed(() => this.selectedTicket()?.id));
}
