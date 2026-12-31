import { DatePipe, TitleCasePipe } from '@angular/common';
import { afterRenderEffect, Component, ElementRef, inject, input, output } from '@angular/core';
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

  constructor() {
    const inbox = inject<ElementRef<HTMLElement>>(ElementRef);
    afterRenderEffect(() => {
      // Nur bei einer neuen Trefferliste zurückscrollen, nicht bei der Ticketauswahl.
      this.tickets();
      inbox.nativeElement.scrollTop = 0;
    });
  }
}
