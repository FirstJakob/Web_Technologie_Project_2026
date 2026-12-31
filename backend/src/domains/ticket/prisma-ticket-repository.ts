import { prisma } from "../../config/database.ts";
import type {
  StatusEntryLog,
  TicketChanged,
  TicketRecord,
  TicketRepository,
  TicketSummary,
} from "./ticket-repository.ts";
import type { TicketPriority } from "./ticket-priority.ts";
import type { TicketStatus } from "./ticket-status.ts";

const withTenant = { client: { select: { tenantId: true } } } as const;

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

function toSummary(ticket: {
  id: number;
  title: string;
  priority: TicketPriority;
  status: TicketStatus;
  service: { name: string; category: { name: string } };
  assignee: { name: string } | null;
  statusLogs: { timestamp: Date }[];
  openedAt: Date;
}): TicketSummary {
  return {
    id: ticket.id,
    title: ticket.title,
    category: ticket.service.category.name,
    serviceName: ticket.service.name,
    serviceOwnerName: ticket.assignee?.name ?? null,
    priority: ticket.priority,
    status: ticket.status,
    lastUpdatedAt: ticket.statusLogs[0]?.timestamp ?? ticket.openedAt,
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

  async findAll(tenantId: number) {
    const tickets = await prisma.ticket.findMany({
      where: { client: { tenantId } },
      include: {
        // JOIN on service (and category) and assignee to get their names and category
        service: { include: { category: true } }, // all columns
        assignee: { select: { name: true } }, // select only name column
        statusLogs: {
          select: { timestamp: true },
          orderBy: { timestamp: "desc" },
          take: 1,
        },
      },
      orderBy: { id: "asc" },
    });
    return tickets
      .map(toSummary)
      .sort((a, b) => b.lastUpdatedAt.getTime() - a.lastUpdatedAt.getTime());
  },
};
