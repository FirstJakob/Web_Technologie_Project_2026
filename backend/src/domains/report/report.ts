import type { TicketStatus } from '../ticket/ticket-status.ts';

export const reportMetrics = [
    'tickets-time-period',
    'top-services',
    'owner-workload',
    'resolution-time',
] as const;

export type ReportMetric = typeof reportMetrics[number];

export function isReportMetric(value: unknown): value is ReportMetric {
    return reportMetrics.some((metric) => metric === value);
}

export const reportTimeInterval = ['day', 'week', 'month'] as const;

export type ReportInterval = typeof reportTimeInterval[number];

export function isReportInterval(value: unknown): value is ReportInterval {
    return reportTimeInterval.some((interval) => interval === value);
}

export const reportGroups = ['service', 'owner'] as const;

export type ReportGroup = typeof reportGroups[number];

export function isReportGroup(value: unknown): value is ReportGroup {
    return reportGroups.some((grouping) => grouping === value);
}

export interface ReportFilters {
    from?: Date;
    to?: Date;
    serviceId?: number;
    status?: TicketStatus;
}

export interface TicketRecord {
    status: TicketStatus;
    openedAt: Date | null;
    closedAt: Date | null;
    cancelled: boolean;
    serviceId: number;
    serviceName: string;
    ownerId: number | null;
    ownerName: string | null;
}

export interface ReportEntry {
    label: string;
    value: number;
}