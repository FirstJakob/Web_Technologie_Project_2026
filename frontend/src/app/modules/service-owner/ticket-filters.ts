import { priorities, Ticket } from './models/ticket.model';

export interface TicketFilters {
  search: string;
  status: string;
  priority: string;
  serviceName: string;
  area: string;
  exactArea: boolean;
  sort: 'newest' | 'oldest' | 'priority';
}

export const defaultFilters: TicketFilters = {
  search: '',
  status: '',
  priority: '',
  serviceName: '',
  area: '',
  exactArea: false,
  sort: 'newest',
};

export function filterTickets(tickets: readonly Ticket[], filters: TicketFilters): Ticket[] {
  const query = filters.search.trim().toLowerCase();
  const area = filters.area.trim().toLowerCase();
  const matches = tickets.filter(ticket => {
    const location = ticket.area?.trim().toLowerCase();
    return (`#${ticket.id}`.includes(query) || ticket.title.toLowerCase().includes(query)) &&
      (!filters.status || ticket.status === filters.status) &&
      (!filters.priority || ticket.priority === filters.priority) &&
      (!filters.serviceName || ticket.serviceName === filters.serviceName) &&
      (!area || (filters.exactArea ? location === area : location?.includes(area)));
  });

  return matches.sort((a, b) => {
    if (filters.sort === 'priority') {
      const difference = priorities.indexOf(a.priority) - priorities.indexOf(b.priority);
      if (difference) return difference;
    }
    if (!a.openedAt || !b.openedAt) return Number(!!b.openedAt) - Number(!!a.openedAt);
    const newestFirst = b.openedAt.localeCompare(a.openedAt);
    return filters.sort === 'oldest' ? -newestFirst : newestFirst;
  });
}
