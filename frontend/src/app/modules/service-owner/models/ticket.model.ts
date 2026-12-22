export interface Ticket {
  id: number;
  serviceName: string;
  status: string;
  priority: string;
  openedAt: string;
  description: string;
  internalNotes?: string;
}
