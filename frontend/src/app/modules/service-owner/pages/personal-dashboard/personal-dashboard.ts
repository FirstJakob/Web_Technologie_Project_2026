import { DatePipe, TitleCasePipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { EmptyState } from '../../../../commons/components/empty-state/empty-state';
import { MatButtonModule } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { priorities } from '../../models/ticket.model';
import { ServiceOwnerService } from '../../service-owner.service';

const statistics = [
  { label: 'Open Tickets', status: 'ASSIGNED', icon: 'inbox' },
  { label: 'In Progress', status: 'IN_PROGRESS', icon: 'pending_actions' },
  { label: 'Resolved', status: 'RESOLVED', icon: 'check_circle_outline' },
  { label: 'Total Tickets', status: null, icon: 'confirmation_number' },
] as const;

@Component({
  selector: 'app-personal-dashboard',
  imports: [DatePipe, MatButtonModule, MatIcon, RouterLink, TitleCasePipe, EmptyState],
  templateUrl: './personal-dashboard.html',
  styleUrl: './personal-dashboard.scss',
})
export class PersonalDashboard {
  private readonly tickets = inject(ServiceOwnerService).tickets;

  protected readonly cards = computed(() => {
    const tickets = this.tickets();
    return statistics.map(card => ({
      ...card,
      count: card.status ? tickets.filter(ticket => ticket.status === card.status).length : tickets.length,
    }));
  });

  protected readonly workload = computed(() => {
    const active = this.tickets().filter(ticket =>
      ['ASSIGNED', 'IN_PROGRESS', 'ON_HOLD'].includes(ticket.status)
    );
    const rows = priorities.map(priority => ({
      priority,
      count: active.filter(ticket => ticket.priority === priority).length,
    }));
    const maximum = Math.max(1, ...rows.map(row => row.count));
    return { rows, maximum, total: active.length };
  });

  protected readonly recentTickets = computed(() =>
    this.tickets()
      .map(ticket => ({
        ticket,
        lastActivity: ticket.updatedAt ?? ticket.assignedAt ?? ticket.openedAt,
      }))
      .sort((a, b) => (b.lastActivity ?? '').localeCompare(a.lastActivity ?? '') || b.ticket.id - a.ticket.id)
      .slice(0, 5)
  );
}
