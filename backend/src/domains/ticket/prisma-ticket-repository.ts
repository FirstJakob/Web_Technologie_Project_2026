import { prisma } from '../../config/database.ts';
import type { StatusEntryLog, TicketChanged, TicketRecord, TicketRepository } from "./ticket-repository.ts";

export const prismaTicketRepository: TicketRepository = {
    async findById(tenantId: number, ticketId: number) {
        const ticket = await prisma.ticket.findFirst({
            where: { id: ticketId, client: { tenantId }},
            include: { client: { select: { tenantId: true}}},
        });

        if (!ticket) {
            return undefined;
        }
        return { 
            id: ticket.id,
            tenantId: ticket.client.tenantId,
            clientId: ticket.clientId,
            assigneeId: ticket.assigneeId,
            status: ticket.status,
        };
    },


    async saveTransition(ticketId: number, change: TicketChanged, log: StatusEntryLog) {
        const [ticket] = await prisma.$transaction([
            prisma.ticket.update({
                where: { id: ticketId },
                data: {
                    status: change.status,
                    assigneeId: change.assigneeId,
                    cancelReason: change.cancelReason,
                    reopenReason: change.reopenReason,
                    resolutionSummary: change.resolutionSummary,
                    closedAt: change.closedAt,
                },
                include: { client: { select: { tenantId: true }}},
            }),
            prisma.statusLog.create({
                data: {
                    ticketId: log.ticketId,
                    authorId: log.authorId,
                    status: log.status,
                    description: log.description,
                },
            }),
        ]);

        const record: TicketRecord = { 
            id: ticket.id,
            tenantId: ticket.client.tenantId,
            clientId: ticket.clientId,
            assigneeId: ticket.assigneeId,
            status: ticket.status,
        };
        return record;

    },

};