import { TitleCasePipe } from '@angular/common';
import { Component, computed, input, model, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatIcon } from '@angular/material/icon';
import { priorities, Ticket } from '../../models/ticket.model';
import { defaultFilters, TicketFilters } from '../../ticket-filters';

@Component({
  selector: 'app-inbox-controls',
  imports: [FormsModule, MatAutocompleteModule, MatIcon, TitleCasePipe],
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
    const values = (key: 'status' | 'serviceName') =>
      [...new Set(tickets.map(ticket => ticket[key]))].sort();

    return [
      { key: 'status', label: 'Status', options: values('status') },
      { key: 'priority', label: 'Priority', options: priorities },
      { key: 'serviceName', label: 'Service', options: values('serviceName') },
    ] as const;
  });

  private readonly areas = computed(() => {
    const names = new Map<string, string>();
    for (const ticket of this.tickets()) {
      const area = ticket.area?.trim();
      if (area) names.set(area.toLowerCase(), area);
    }
    return [...names.values()].sort((a, b) => a.localeCompare(b, 'en', { sensitivity: 'base' }));
  });

  protected readonly suggestions = computed(() => {
    const { area, exactArea } = this.filters();
    const query = area.trim().toLowerCase();
    return exactArea ? this.areas() : this.areas().filter(name => name.toLowerCase().includes(query));
  });

  protected readonly activeCount = computed(() =>
    this.fields().filter(field => this.filters()[field.key]).length + (this.filters().area.trim() ? 1 : 0)
  );

  protected setArea(area: string, exactArea = false) {
    this.filters.update(filters => ({ ...filters, area, exactArea }));
  }

  protected update<K extends keyof TicketFilters>(key: K, value: TicketFilters[K]) {
    this.filters.update(filters => ({ ...filters, [key]: value }));
  }

  protected reset() {
    this.filters.set(defaultFilters);
  }
}
