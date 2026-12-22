import { Component, inject, linkedSignal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { TicketDetails } from '../../components/ticket-details/ticket-details';
import { TicketInbox } from '../../components/ticket-inbox/ticket-inbox';
import { Ticket } from '../../models/ticket.model';
import { ServiceOwnerService } from '../../service-owner.service';

@Component({
  selector: 'app-ticket-workspace',
  imports: [TicketInbox, TicketDetails],
  templateUrl: './ticket-workspace.html',
  styleUrl: './ticket-workspace.scss',
})
export class TicketWorkspace {
  protected readonly tickets = toSignal(inject(ServiceOwnerService).getTickets(), {
    initialValue: [],
  });
  protected readonly selectedTicket = linkedSignal<Ticket | undefined>(() => this.tickets()[0]);
}
