export const priorities = ['URGENT', 'HIGH', 'MEDIUM', 'LOW'] as const;

export interface Ticket {
  id: number;
  title: string;
  serviceName: string;
  area: string;
  status: string;
  priority: typeof priorities[number];
  openedAt: string;
  assignedAt: string;
  updatedAt?: string;
  description: string;
  internalNotes?: string;
}
