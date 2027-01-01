import type { ReportEntry, ReportGroup, ReportInterval, TicketRecord  } from "./report.ts";

const activeStatuses = [ 'ASSIGNED', 'IN_PROGRESS', 'ON_HOLD'];

function sortedEntries(total: Map<string, number>): ReportEntry[] {
    return [...total.entries()]
    .map(([label, value]) => ({ label, value }))
    .sort((a,b) => b.value - a.value || a.label.localeCompare(b.label));
}

function periodStart(date: Date, interval: ReportInterval) {
    if (interval === 'month') {
        return date.toISOString().slice(0,7);
    }
    if (interval === 'day') {
        return date.toISOString().slice(0,10);
    }
    const monday = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
    monday.setUTCDate(monday.getUTCDate() - ((monday.getUTCDay() + 6) % 7));
    return monday.toISOString().slice(0,10);
}

export function ticketsPerPeriod(tickets: TicketRecord[], interval: ReportInterval): ReportEntry[] {
    const total = new Map<string, number>();
    for (const ticket of tickets) {
        if (ticket.openedAt) {
            const label = periodStart(ticket.openedAt, interval);
            total.set(label, (total.get(label) ?? 0) + 1);
        }
    }
    return [...total.entries()]
    .map(([label, value]) => ({ label, value }))
    .sort((a,b) => a.label.localeCompare(b.label));
}

export function mostRequestedServices(tickets: TicketRecord[]): ReportEntry[] {
    const total = new Map<string, number>();
    for (const ticket of tickets) {
        total.set(ticket.serviceName, (total.get(ticket.serviceName) ?? 0) +1);
    }
    return sortedEntries(total).slice(0, 10);
}

export function ticketsPerOwner(tickets: TicketRecord[]): ReportEntry[] {
    const total = new Map<string, number>();
    for ( const ticket of tickets) {
        if ( ticket.ownerName && activeStatuses.includes(ticket.status)) {
            total.set(ticket.ownerName, (total.get(ticket.ownerName) ?? 0) + 1);
        }
    }
    return sortedEntries(total);
}

export function averageResolutionTime(tickets: TicketRecord[], group: ReportGroup): ReportEntry[] {
    const duration = new Map<string, number[]>();
    for(const ticket of tickets) {
        if (!ticket.openedAt || !ticket.closedAt || ticket.cancelled) {
            continue;
        }
        const label = group === 'service' ? ticket.serviceName : ticket.ownerName;
        if (!label) {
            continue;
        }
        const list = duration.get(label) ?? [];
        list.push((ticket.closedAt.getTime() - ticket.openedAt.getTime()) / 3600000);
        duration.set(label, list);
    }
    return [...duration.entries()]
    .map(([label, list]) => ({
        label,
        value: Math.round((list.reduce((sum, hour) => sum + hour, 0) / list.length) * 10) / 10,
    }))
    .sort((a,b) => a.label.localeCompare(b.label));
}