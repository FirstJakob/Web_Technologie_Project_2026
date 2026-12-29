import { DatePipe, TitleCasePipe } from '@angular/common';
import { afterRenderEffect, Component, DestroyRef, ElementRef, inject, input, output } from '@angular/core';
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
    const list = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const showSelection = () => {
      if (list.scrollHeight <= list.clientHeight) return;
      const selected = list.querySelector('button[aria-pressed="true"]');
      if (!selected) return;

      // Nur die Liste verschieben, damit der Fokus im Suchfeld sichtbar bleibt.
      const row = selected.getBoundingClientRect();
      const bounds = list.getBoundingClientRect();
      if (row.top < bounds.top) list.scrollTop += row.top - bounds.top;
      else if (row.bottom > bounds.bottom) list.scrollTop += row.bottom - bounds.bottom;
    };

    afterRenderEffect(() => {
      if (this.tickets().length) list.scrollTop = 0;
      showSelection();
    });

    // Beim Öffnen der Filter verkleinert sich die Liste auch ohne neue Treffer.
    const observer = new ResizeObserver(showSelection);
    observer.observe(list);
    inject(DestroyRef).onDestroy(() => observer.disconnect());
  }
}
