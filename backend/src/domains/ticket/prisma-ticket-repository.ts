import { prisma } from '../../config/database.ts';
import type { Prisma } from '../../generated/prisma_client/client.ts';
import type { AssignedTicket } from './ticket-repository.ts';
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

function assignedTo(tenantId: number, assigneeId: number): Prisma.TicketWhereInput {
    return {
        assigneeId,
        client: { tenantId },
        service: { category: { tenantId } },
        status: { not: 'NEW' },
    };
}

const summaryFields = {
    id: true, title: true, serviceId: true, status: true, priority: true, area: true, openedAt: true,
    service: { select: { name: true } },
    statusLogs: {
        select: { status: true, fromStatus: true, timestamp: true },
        orderBy: [{ timestamp: 'desc' }, { id: 'desc' }],
    },
} satisfies Prisma.TicketSelect;

const workTimes = { createdAt: true, updatedAt: true } as const;
type SummaryRow = Prisma.TicketGetPayload<{ select: typeof summaryFields }> & {
    workLogs: { createdAt: Date; updatedAt: Date }[];
};

function toSummary({ service, statusLogs, workLogs, ...ticket }: SummaryRow): AssignedTicket {
    // IN_PROGRESS → ASSIGNED ist eine Eskalation ohne neue Zuweisung.
    const assignment = statusLogs.find(log => log.status === 'ASSIGNED' && log.fromStatus !== 'IN_PROGRESS');
    let updatedAt = statusLogs[0]?.timestamp ?? ticket.openedAt;
    for (const log of workLogs) {
        const latest = log.updatedAt > log.createdAt ? log.updatedAt : log.createdAt;
        if (!updatedAt || latest > updatedAt) updatedAt = latest;
    }
    return { ...ticket, serviceName: service.name, assignedAt: assignment?.timestamp ?? null, updatedAt };
}

export const prismaTicketRepository: TicketRepository = {
    async findAssigned(tenantId, assigneeId) {
        const tickets = await prisma.ticket.findMany({
            where: assignedTo(tenantId, assigneeId),
            select: {
                ...summaryFields,
                workLogs: { where: { author: { tenantId } }, select: workTimes },
            },
            orderBy: { id: 'asc' },
        });
        return tickets.map(toSummary);
    },

    async findAssignedById(tenantId, assigneeId, ticketId) {
        const ticket = await prisma.ticket.findFirst({
            where: { ...assignedTo(tenantId, assigneeId), id: ticketId },
            select: {
                ...summaryFields,
                description: true,
                workLogs: {
                    where: { author: { tenantId } },
                    select: {
                        ...workTimes, id: true, timeSpentMin: true, materialsUsed: true, internalNotes: true,
                        author: { select: { name: true } },
                    },
                    orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
                },
            },
        });
        if (!ticket) return undefined;
        return {
            ...toSummary(ticket),
            description: ticket.description,
            workLogs: ticket.workLogs.map(({ author, ...log }) => ({ ...log, authorName: author.name })),
        };
    },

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
