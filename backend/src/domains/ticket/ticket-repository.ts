import type { TicketStatus } from './ticket-status.ts';
import { prismaTicketRepository } from './prisma-ticket-repository.ts';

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

export interface TicketRepository {
    findById(tenantId: number, ticketId: number): Promise<TicketRecord | undefined>;
    saveTransition(ticketId: number, change: TicketChanged, log: StatusEntryLog):
    Promise<TicketRecord | undefined>;
}

export const ticketRepository: TicketRepository = prismaTicketRepository;