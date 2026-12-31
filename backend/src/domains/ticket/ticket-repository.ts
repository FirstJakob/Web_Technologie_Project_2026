import type { TicketStatus } from './ticket-status.ts';
import { prismaTicketRepository } from './prisma-ticket-repository.ts';
import type { TicketPriority } from "./ticket-priority.ts";

export interface TicketRecord {
    id: number;
    tenantId: number;
    clientId: number;
    assigneeId: number | null;
    status: TicketStatus;
}

export interface TicketChanged {
    status: TicketStatus;
    assigneeId?: number | null;
    cancelReason?: string;
    reopenReason?: string;
    resolutionSummary?: string;
    closedAt?: Date;
}

export interface StatusEntryLog {
    ticketId: number;
    authorId: number;
    fromStatus: TicketStatus;
    status: TicketStatus;
    description: string | null;
}

export interface TicketSummary {
  id: number;
  title: string;
  category: string;
  serviceName: string;
  serviceOwnerName: string | null;
  priority: TicketPriority;
  status: TicketStatus;
  lastUpdatedAt: Date;
}

export interface TicketRepository {
    findById(tenantId: number, ticketId: number): Promise<TicketRecord | undefined>;
    saveTransition(ticketId: number, change: TicketChanged, log: StatusEntryLog):
    Promise<TicketRecord | undefined>;
  findAll(tenantId: number): Promise<TicketSummary[]>;
}

export const ticketRepository: TicketRepository = prismaTicketRepository;
