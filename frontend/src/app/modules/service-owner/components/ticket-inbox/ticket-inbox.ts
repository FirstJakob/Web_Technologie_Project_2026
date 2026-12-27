import { DatePipe, TitleCasePipe } from '@angular/common';
import { afterRenderEffect, Component, ElementRef, inject, input, output, untracked } from '@angular/core';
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
  readonly requestedId = input<number>();
  readonly ticketSelected = output<Ticket>();

  constructor() {
    const inbox = inject<ElementRef<HTMLElement>>(ElementRef);
    afterRenderEffect(() => {
      // Nur bei einer neuen Trefferliste zurückscrollen, nicht bei der Ticketauswahl.
      const tickets = this.tickets();
      const requestedId = this.requestedId();
      const list = inbox.nativeElement;
      list.scrollTop = 0;
      if (requestedId && requestedId !== tickets[0]?.id && requestedId === untracked(this.selectedTicket)?.id) {
        const selected = list.querySelector('button[aria-pressed="true"]');
        selected?.scrollIntoView({ block: 'nearest' });
      }
    });
  }
}
