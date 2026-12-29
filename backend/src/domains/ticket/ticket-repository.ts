import type { TicketStatus } from './ticket-status.ts';
import { prismaTicketRepository } from './prisma-ticket-repository.ts';
import type { Priority } from '../../generated/prisma_client/enums.ts';

export interface TicketInput {
    serviceId: number;
    title: string;
    description: string;
    priority: Priority;
}

export interface ReviewInput {
    rating: number;
    comment: string;
}

export interface TicketRecord {
    id: number;
    tenantId: number;
    clientId: number;
    assigneeId: number | null;
    status: TicketStatus;
    title: string;
    description: string;
    priority: Priority;
    openedAt: Date | null;
    closedAt: Date | null;
    updatedAt: Date | null;
    service: { id: number; name: string };
    assignee: { id: number; name: string } | null;
    cancelReason: string | null;
    reopenReason: string | null;
    resolutionSummary: string | null;
    review: { rating: number; comment: string | null; createdAt: Date } | null;
    statusLogs: {
        id: number;
        fromStatus: TicketStatus | null;
        status: TicketStatus;
        description: string | null;
        timestamp: Date;
        author: { id: number; name: string } | null;
    }[];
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
    findForClient(tenantId: number, clientId: number): Promise<TicketRecord[]>;
    createForClient(tenantId: number, clientId: number, input: TicketInput): Promise<TicketRecord>;
    findById(tenantId: number, ticketId: number): Promise<TicketRecord | undefined>;
    saveReview(
        tenantId: number,
        clientId: number,
        ticketId: number,
        input: ReviewInput,
    ): Promise<TicketRecord | undefined>;
    saveTransition(
        ticketId: number,
        change: TicketChanged,
        log: StatusEntryLog,
    ): Promise<TicketRecord | undefined>;
}

export const ticketRepository: TicketRepository = prismaTicketRepository;
