import { TitleCasePipe } from '@angular/common';
import { Component, computed, input, model, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatIcon } from '@angular/material/icon';
import { priorities, Ticket } from '../../models/ticket.model';
import { defaultFilters, TicketFilters } from '../../ticket-filters';

@Component({
  selector: 'app-inbox-controls',
  imports: [FormsModule, MatIcon, TitleCasePipe],
  templateUrl: './inbox-controls.html',
  styleUrl: './inbox-controls.scss',
})
export class InboxControls {
  readonly tickets = input.required<readonly Ticket[]>();
  readonly resultCount = input.required<number>();
  readonly filters = model.required<TicketFilters>();

  protected readonly expanded = signal(false);
  protected readonly fields = computed(() => {
    const tickets = this.tickets();
    const values = (key: 'status' | 'serviceName' | 'area') =>
      [...new Set(tickets.map(ticket => ticket[key]).filter(value => value !== null))].sort();

    return [
      { key: 'status', label: 'Status', options: values('status') },
      { key: 'priority', label: 'Priority', options: priorities },
      { key: 'serviceName', label: 'Service', options: values('serviceName') },
      { key: 'area', label: 'Area', options: values('area') },
    ] as const;
  });

  protected readonly activeCount = computed(() =>
    this.fields().filter(field => this.filters()[field.key]).length
  );

  protected update<K extends keyof TicketFilters>(key: K, value: TicketFilters[K]) {
    this.filters.update(filters => ({ ...filters, [key]: value }));
  }

  protected reset() {
    this.filters.set(defaultFilters);
  }
}
