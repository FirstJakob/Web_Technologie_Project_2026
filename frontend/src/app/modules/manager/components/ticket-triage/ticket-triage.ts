import { Component, input } from "@angular/core";

export interface Ticket {
  id: number;
  ticketTitle: string;
  category: string;
  serviceName: string;
  serviceOwnerName: string | null;
  priority: string;
  ticketStatus: string;
}

@Component({
  imports: [],
  selector: "app-ticket-triage",
  styleUrl: "./ticket-triage.scss",
  templateUrl: "./ticket-triage.html",
})
export class TicketTriage {
  readonly tickets = input.required<Ticket[]>();
}
