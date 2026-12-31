import { prisma } from '../../config/database.ts';
import type { ReportFilters, TicketRecord } from './report.ts';
import type { ReportRepository } from './report-repository.ts';

export const prismaReportRepository: ReportRepository = {
    async findTickets(tenantId: number, filters: ReportFilters) {
        const tickets = await prisma.ticket.findMany({
            where: {
                client: { tenantId },
                service: { category: { tenantId } },
                serviceId: filters.serviceId,
                status: filters.status,
                openedAt: { gte: filters.from, lte: filters.to},
            },
            select: {
                status: true,
                openedAt: true,
                closedAt: true,
                cancelReason: true,
                serviceId: true,
                service: { select: { name: true } },
                assignee: { select: { id: true, name: true } },
            },
        });

        return tickets.map((ticket): TicketRecord => ({
            status: ticket.status, 
            openedAt: ticket.openedAt,
            closedAt: ticket.closedAt,
            cancelled: ticket.cancelReason !== null, 
            serviceId: ticket.serviceId, 
            serviceName: ticket.service.name,
            ownerId: ticket.assignee?.id ?? null, 
            ownerName: ticket.assignee?.name ?? null,
        }));
    },
};