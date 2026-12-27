import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatIcon } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { ServiceOwnerService } from '../../service-owner.service';

const statistics = [
  { label: 'Open Tickets', status: 'ASSIGNED', icon: 'inbox' },
  { label: 'In Progress', status: 'IN_PROGRESS', icon: 'pending_actions' },
  { label: 'Resolved', status: 'RESOLVED', icon: 'check_circle_outline' },
  { label: 'Total Tickets', status: null, icon: 'confirmation_number' },
] as const;

@Component({
  selector: 'app-personal-dashboard',
  imports: [MatIcon, RouterLink],
  templateUrl: './personal-dashboard.html',
  styleUrl: './personal-dashboard.scss',
})
export class PersonalDashboard {
  private readonly tickets = toSignal(inject(ServiceOwnerService).getTickets(), { initialValue: [] });

  protected readonly cards = computed(() => {
    const tickets = this.tickets();
    return statistics.map(card => ({
      ...card,
      count: card.status ? tickets.filter(ticket => ticket.status === card.status).length : tickets.length,
    }));
  });
}
