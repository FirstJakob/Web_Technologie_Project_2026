import type { StatusEntryLog, TicketChanged, TicketRecord, TicketRepository } from "./ticket-repository.ts";

const tickets: TicketRecord[] = [
    { id: 1, tenantId: 1, clientId: 1, assigneeId: null, status: 'NEW'},
    { id: 2, tenantId: 1, clientId: 1, assigneeId: 3, status: 'ASSIGNED'},
    { id: 3, tenantId: 1, clientId: 1, assigneeId: 3, status: 'IN_PROGRESS'},
    { id: 4, tenantId: 1, clientId: 1, assigneeId: 3, status: 'RESOLVED'},
    { id: 5, tenantId: 2, clientId: 5, assigneeId: null, status: 'NEW'},

];

export const statusLogs: StatusEntryLog[] = [];

export const sampleTicketRepository: TicketRepository = {
    async findById(tenantId: number, ticketId: number) {
        const ticket = tickets.find((item) => item.id === ticketId && item.tenantId === tenantId);
        return ticket ? { ...ticket } : undefined;
        
    },

    async saveTransition(ticketId: number, change: TicketChanged, log: StatusEntryLog) {
        const ticket = tickets.find((item) => item.id === ticketId);
        if(!ticket) {
            throw new Error("Ticket not found");
        }
        ticket.status = change.status;
        if (change.assigneeId !== undefined) {
            ticket.assigneeId = change.assigneeId;
        }
        statusLogs.push(log);
        return {...ticket };
    },
};