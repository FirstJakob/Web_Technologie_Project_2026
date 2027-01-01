import type { ReportFilters, TicketRecord } from "./report.ts";
import { prismaReportRepository } from './prisma-report-repository.ts';

export interface ReportRepository {
    findTickets(tenantId: number, filters: ReportFilters): Promise<TicketRecord[]>;

}

export const reportRepository: ReportRepository = prismaReportRepository;