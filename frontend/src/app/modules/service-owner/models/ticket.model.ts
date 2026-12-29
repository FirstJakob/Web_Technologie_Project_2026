export const priorities = ['URGENT', 'HIGH', 'MEDIUM', 'LOW'] as const;

export interface Ticket {
  id: number;
  title: string;
  serviceId: number;
  serviceName: string;
  area: string | null;
  status: string;
  priority: typeof priorities[number];
  openedAt: string | null;
  assignedAt: string | null;
  updatedAt: string | null;
}

export interface TicketDetail extends Ticket {
  description: string;
  workLogs: readonly WorkLog[];
}

export interface WorkLog {
  id: number;
  createdAt: string;
  updatedAt: string;
  authorName: string;
  timeSpentMin: number | null;
  materialsUsed: string | null;
  internalNotes: string | null;
}
