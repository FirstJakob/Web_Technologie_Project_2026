import { Component, computed, input, signal } from "@angular/core";
import { MatSortModule, Sort } from "@angular/material/sort";
import { DatePipe } from "@angular/common";

export interface Ticket {
  id: number;
  ticketTitle: string;
  category: string;
  serviceName: string;
  serviceOwnerName: string | null;
  priority: string;
  ticketStatus: string;
  lastUpdatedAt: Date;
}

@Component({
  imports: [MatSortModule, DatePipe],
  selector: "app-ticket-triage",
  styleUrl: "./ticket-triage.scss",
  templateUrl: "./ticket-triage.html",
})
export class TicketTriage {
  readonly tickets = input.required<Ticket[]>();

  private readonly currentSort = signal<Sort>({ active: "", direction: "" });

  readonly sortedData = computed(() => {
    // ... spread operator to create a copy of the tickets array, data is a copy
    const data = [...this.tickets()];
    const sort = this.currentSort();
    if (!sort.active || sort.direction === "") {
      return data;
    }

    const isAsc = sort.direction === "asc";
    return data.sort((a, b) => {
      switch (sort.active) {
        case "id":
          return compare(a.id, b.id, isAsc);
        case "ticketTitle":
          return compare(a.ticketTitle, b.ticketTitle, isAsc);
        case "serviceName":
          return compare(a.serviceName, b.serviceName, isAsc);
        case "priority":
          return compare(a.priority, b.priority, isAsc);
        case "ticketStatus":
          return compare(a.ticketStatus, b.ticketStatus, isAsc);
        case "serviceOwnerName":
          return compare(
            a.serviceOwnerName ?? "",
            b.serviceOwnerName ?? "",
            isAsc,
          );
        case "lastUpdatedAt":
          return compare(
            a.lastUpdatedAt.getTime(),
            b.lastUpdatedAt.getTime(),
            isAsc,
          );
        default:
          return 0;
      }
    });
  });

  sortData(sort: Sort) {
    this.currentSort.set(sort);
  }
}

function compare(a: number | string, b: number | string, isAsc: boolean) {
  if (a === b) {
    return 0;
  }
  return (a < b ? -1 : 1) * (isAsc ? 1 : -1);
}
// Sorting stolen from Angular Components header example
