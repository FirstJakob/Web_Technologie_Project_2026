import { prisma } from '../../config/database.ts';
import type { StatusEntryLog, TicketChanged, TicketRecord, TicketRepository } from './ticket-repository.ts';
import type { Prisma } from '../../generated/prisma_client/client.ts';
import { HttpError } from '../../middleware/http-error.ts';

const ticketDetails = {
    client: { select: { tenantId: true } },
    service: { select: { id: true, name: true } },
    assignee: { select: { id: true, name: true } },
    review: { select: { rating: true, comment: true, createdAt: true } },
    statusLogs: {
        select: {
            id: true,
            fromStatus: true,
            status: true,
            description: true,
            timestamp: true,
            author: { select: { id: true, name: true } },
        },
        orderBy: [{ timestamp: 'desc' }, { id: 'desc' }],
    },
} satisfies Prisma.TicketInclude;

type TicketWithDetails = Prisma.TicketGetPayload<{ include: typeof ticketDetails }>;

function toRecord(ticket: TicketWithDetails): TicketRecord {
    const updates = [ticket.openedAt, ticket.closedAt, ticket.statusLogs[0]?.timestamp, ticket.review?.createdAt];
    const updatedAt = updates.reduce<Date | null>(
        (latest, date) => date && (!latest || date > latest) ? date : latest,
        null,
    );
    return {
        id: ticket.id,
        tenantId: ticket.client.tenantId,
        clientId: ticket.clientId,
        assigneeId: ticket.assigneeId,
        status: ticket.status,
        title: ticket.title,
        description: ticket.description,
        priority: ticket.priority,
        openedAt: ticket.openedAt,
        closedAt: ticket.closedAt,
        updatedAt,
        service: ticket.service,
        assignee: ticket.assignee,
        cancelReason: ticket.cancelReason,
        reopenReason: ticket.reopenReason,
        resolutionSummary: ticket.resolutionSummary,
        review: ticket.review,
        statusLogs: ticket.statusLogs,
    };
}

export const prismaTicketRepository: TicketRepository = {
    async findForClient(tenantId, clientId) {
        const tickets = await prisma.ticket.findMany({
            where: { clientId, client: { tenantId }, service: { category: { tenantId } } },
            include: ticketDetails,
        });
        return tickets.map(toRecord).sort((a, b) =>
            (b.updatedAt?.getTime() ?? 0) - (a.updatedAt?.getTime() ?? 0) || b.id - a.id);
    },

    async createForClient(tenantId, clientId, input) {
        return prisma.$transaction(async tx => {
            const service = await tx.service.findFirst({
                where: { id: input.serviceId, category: { tenantId }, visibility: true },
                select: { availability: true },
            });
            if (!service) {
                throw new HttpError(404, 'Service not found.');
            }
            if (!service.availability) {
                throw new HttpError(409, 'This service is currently unavailable.');
            }

            const ticket = await tx.ticket.create({
                data: {
                    ...input,
                    clientId,
                    status: 'NEW',
                    openedAt: new Date(),
                    statusLogs: { create: { status: 'NEW', authorId: clientId, description: 'Ticket created.' } },
                },
                include: ticketDetails,
            });
            return toRecord(ticket);
        });
    },

    async findById(tenantId: number, ticketId: number) {
        const ticket = await prisma.ticket.findFirst({
            where: { id: ticketId, client: { tenantId }, service: { category: { tenantId } } },
            include: ticketDetails,
        });

        return ticket ? toRecord(ticket) : undefined;
    },

    async saveReview(tenantId, clientId, ticketId, input) {
        return prisma.$transaction(async tx => {
            // Lock the ticket so review eligibility cannot race a status change.
            const locked = await tx.ticket.updateMany({
                where: {
                    id: ticketId,
                    clientId,
                    client: { tenantId },
                    service: { category: { tenantId } },
                    status: 'RESOLVED',
                },
                data: { status: 'RESOLVED' },
            });
            if (locked.count === 0) {
                return undefined;
            }
            const existingReview = await tx.review.findUnique({ where: { ticketId } });
            if (existingReview) {
                return undefined;
            }

            await tx.review.create({ data: { ticketId, ...input } });
            const ticket = await tx.ticket.findUniqueOrThrow({
                where: { id: ticketId },
                include: ticketDetails,
            });
            return toRecord(ticket);
        });
    },

    async saveTransition(ticketId: number, change: TicketChanged, log: StatusEntryLog) {
        return prisma.$transaction( async (tx) => {
            const updated = await tx.ticket.updateMany({
                where: { id: ticketId, status: log.fromStatus },
                data: {
                    status: change.status,
                    assigneeId: change.assigneeId,
                    cancelReason: change.cancelReason,
                    reopenReason: change.reopenReason,
                    resolutionSummary: change.resolutionSummary,
                    closedAt: change.closedAt,
                },
            });
            if ( updated.count === 0) {
                return undefined;
            }

            await tx.statusLog.create({
                 data: {
                    ticketId: log.ticketId,
                    authorId: log.authorId,
                    fromStatus: log.fromStatus,
                    status: log.status,
                    description: log.description,
                },
            });

            const ticket = await tx.ticket.findUniqueOrThrow({
                where: { id: ticketId},
                include: ticketDetails,
            });
            return toRecord(ticket);
        });
    },

};
