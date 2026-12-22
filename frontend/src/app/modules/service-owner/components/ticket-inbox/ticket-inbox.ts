import { DatePipe, TitleCasePipe } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { Ticket } from '../../models/ticket.model';

@Component({
  selector: 'app-ticket-inbox',
  imports: [DatePipe, TitleCasePipe],
  templateUrl: './ticket-inbox.html',
  styleUrl: './ticket-inbox.scss',
})
export class TicketInbox {
  readonly tickets = input.required<readonly Ticket[]>();
  readonly selectedTicket = input.required<Ticket | undefined>();
  readonly ticketSelected = output<Ticket>();
}
