import { HttpError } from '../../middleware/http-error.ts';
import type { AuthUser } from '../user/user.ts';
import { isTicketStatus } from '../ticket/ticket-status.ts';
import type { ReportFilters, ReportGroup, ReportInterval, ReportEntry } from './report.ts';
import { isReportGroup, isReportInterval, isReportMetric } from './report.ts';
import { ticketsPerOwner, averageResolutionTime, ticketsPerPeriod, mostRequestedServices } from './report-metrics.ts';
import { reportRepository } from './report-repository.ts';

function readParam(value: unknown, name: string) {
    if (value === undefined) {
        return undefined;
    }
    if (typeof value !== 'string' || value.trim().length === 0 || value.length > 50 ) {
        throw new HttpError(400, `Enter a valid ${name}.`);
    }
    return value.trim();
}

function readDate(value: unknown, name: string) {
    const text = readParam(value, name);
    if (text === undefined) {
        return undefined;
    }

    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text);
    if(!match) {
        throw new HttpError(400, `Enter a valid ${name} as YYYY-MM-DD.`);
    }
    const date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
    if (date.toISOString().slice(0,10) !== text) {
        throw new HttpError(400, `Enter a valid ${name} as YYYY-MM-DD.`);
    }
    return date;
}

function readFilters(query: Record<string, unknown>): ReportFilters {
    const filters: ReportFilters = {};

    const from = readDate(query['from'], 'from date');
    const to = readDate(query['to'], 'to date');
    if(from) {
        filters.from = from;
    }
    if (to) {
        filters.to = new Date(to.getTime() + 24 * 3600000 - 1);
    }
    if (from && to && from > to) {
        throw new HttpError(400, 'Enter a valid date.');
    }

    const serviceId = readParam(query['serviceId'], 'service');
    if(serviceId !== undefined) {
        const id = Number(serviceId);
        if (!/^\d+$/.test(serviceId) || !Number.isSafeInteger(id) || id < 1) {
            throw new HttpError(400, 'Enter a valid service.');
        }
        filters.serviceId = id;
    }

    const status = readParam(query['status'], 'status');
    if(status !== undefined) {
        if (!isTicketStatus(status)) {
            throw new HttpError(400, 'Enter a valid status.');
        }
        filters.status = status;
    }
    return filters;
}

function readInterval(value: unknown): ReportInterval {
    const text = readParam(value, 'interval') ?? 'month';
    if (!isReportInterval(text)) {
        throw new HttpError(400, 'Enter a valid time interval: day, week or month.');
    }
    return text;
}

function readGroupBy(value: unknown): ReportGroup {
    const text = readParam(value, 'grouping') ?? 'service';
    if (!isReportGroup(text)) {
        throw new HttpError(400, 'Enter a valid grouping: service or owner');
    }
    return text;
}



export async function createReport(user: AuthUser, metric: unknown, query: Record<string, unknown>) {
    if (user.role !== 'ACCOUNTANT') {
        throw new HttpError(403, 'Denied access');
    }
    if (!isReportMetric(metric)) {
        throw new HttpError(404, 'Report not found');
    }

    const filters = readFilters(query);
    const interval = readInterval(query['interval']);
    const group = readGroupBy(query['grouping']);
    const tickets = await reportRepository.findTickets(user.tenantId, filters);

    let entries: ReportEntry[];
    if (metric === 'tickets-time-period') {
        entries = ticketsPerPeriod(tickets, interval);
    } else if (metric === 'top-services') {
        entries = mostRequestedServices(tickets);
    } else if (metric === 'owner-workload') {
        entries = ticketsPerOwner(tickets);
    } else { 
        entries = averageResolutionTime(tickets, group);
    }

    return { 
        metric, 
        from: readParam(query['from'], 'from date') ?? null,
        to: readParam(query['to'], 'to date') ?? null,
        entries,
        
    };
}