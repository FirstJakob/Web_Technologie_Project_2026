import type { TicketStatus } from './ticket-status.ts';
import type { Priority } from '../../generated/prisma_client/enums.ts';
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

export interface AssignedTicket {
    id: number;
    title: string;
    serviceId: number;
    serviceName: string;
    area: string | null;
    status: TicketStatus;
    priority: Priority;
    openedAt: Date | null;
    assignedAt: Date | null;
    updatedAt: Date | null;
}

export interface AssignedTicketDetails extends AssignedTicket {
    description: string;
    workLogs: {
        id: number;
        authorName: string;
        timeSpentMin: number | null;
        materialsUsed: string | null;
        internalNotes: string | null;
        createdAt: Date;
        updatedAt: Date;
    }[];
}

export interface TicketRepository {
    findAssigned(tenantId: number, assigneeId: number): Promise<AssignedTicket[]>;
    findAssignedById(tenantId: number, assigneeId: number, ticketId: number): Promise<AssignedTicketDetails | undefined>;
    findById(tenantId: number, ticketId: number): Promise<TicketRecord | undefined>;
    saveTransition(ticketId: number, change: TicketChanged, log: StatusEntryLog):
    Promise<TicketRecord | undefined>;
}

export const ticketRepository: TicketRepository = prismaTicketRepository;
