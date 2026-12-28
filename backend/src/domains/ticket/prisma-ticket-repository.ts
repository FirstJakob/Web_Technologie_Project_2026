import { prisma } from '../../config/database.ts';
import type { StatusEntryLog, TicketChanged, TicketRecord, TicketRepository } from "./ticket-repository.ts";

const withTenant = { client: { select: { tenantId: true }}} as const;

function toRecord(ticket: {
    id: number;
    clientId: number;
    assigneeId: number | null;
    status: TicketRecord['status'];
    client: { tenantId: number };
}): TicketRecord {
    return {
        id: ticket.id,
        tenantId: ticket.client.tenantId,
        clientId: ticket.clientId,
        assigneeId: ticket.assigneeId,
        status: ticket.status,
    };
}

export const prismaTicketRepository: TicketRepository = {
    async findById(tenantId: number, ticketId: number) {
        const ticket = await prisma.ticket.findFirst({
            where: { id: ticketId, client: { tenantId }},
            include: withTenant,
        });

        return ticket ? toRecord(ticket) : undefined;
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
                include: withTenant,
            });
            return toRecord(ticket);
        });
    },

};