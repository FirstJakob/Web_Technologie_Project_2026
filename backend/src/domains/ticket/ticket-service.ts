import { HttpError } from  '../../middleware/http-error.ts';
import { userRepository } from '../user/user-repository.ts';
import type { AuthUser } from '../user/user.ts';
import { ticketRepository } from './ticket-repository.ts';
import type { TicketChanged } from './ticket-repository.ts';
import { findTransition, isTicketStatus } from './ticket-status.ts';
import type { TicketStatus } from './ticket-status.ts';

interface TransitionInput {
    toStatus: TicketStatus;
    assigneeId?: number;
    reason?: string;
    summary?: string;
}

function readText(value: unknown, name:string) {
    if (value === undefined) {
        return undefined;
    }
    if (typeof value !== 'string' || value.trim().length === 0 || value.length > 2000) {
        throw new HttpError(400, `Enter a valid ${name}.`);
    }
    return value.trim();
}

function readTransitionInput(body: unknown): TransitionInput {
    if (typeof body !== 'object' || body === null || !('toStatus' in body)) {
        throw new HttpError(400, 'Enter the new status.');
    }
    if(!isTicketStatus(body.toStatus)) {
        throw new HttpError(400, 'Enter a valid status.');
    }

    const input: TransitionInput = { toStatus: body.toStatus };

    if('assigneeId' in body && body.assigneeId !== undefined) {
        const id = body.assigneeId;
        if(typeof id !== 'number' || !Number.isSafeInteger(id) || id < 1) {
            throw new HttpError(400, 'Enter a valid assignee.');
        }
        input.assigneeId = id;
    }

    const reason = readText('reason' in body ? body.reason: undefined, 'reason');
    const summary = readText('summary' in body ? body.summary: undefined, 'summary');
    if(reason) {
        input.reason = reason;
    }
    if(summary) {
        input.summary = summary;
    }
    return input;
}

export async function transitionTicket(user: AuthUser, ticketId: number, body: unknown) {
    const input = readTransitionInput(body);

    const ticket = await ticketRepository.findById(user.tenantId, ticketId);
    if(!ticket) {
        throw new HttpError(404, 'Ticket not found');
    }

    const transition = findTransition(ticket.status, input.toStatus);
    if(!transition) {
        throw new HttpError(409, `A ticket status cannot transition from ${ticket.status} to ${input.toStatus}.`);

    }
    if(!transition.roles.includes(user.role)) {
        throw new HttpError(403, 'Denied access.');
    }

    if(user.role === 'CLIENT' && ticket.clientId !== user.id){
        throw new HttpError(403, 'Denied access.');

    }
    if(user.role === 'SERVICE_OWNER' && ticket.assigneeId !== user.id) {
        throw new HttpError(403, 'Denied access.');
    }


    const change: TicketChanged = { status: input.toStatus};
    let description: string | null = null;

    if (transition.requires === 'assignee') {
        if (input.assigneeId === undefined) {
            throw new HttpError(400, 'Service owner required to assign');
        }

        const assignee = await userRepository.findById(input.assigneeId);
        const validAssignee = assignee?.role === 'SERVICE_OWNER' && assignee.tenantId === user.tenantId;

        if (!validAssignee) {
            throw new HttpError(400, 'Valid service owner required');
        }
        change.assigneeId = input.assigneeId;
    }

    if(transition.requires === 'reason') {
        if(!input.reason) {
            throw new HttpError(400, 'Reason required');
        }

        description = input.reason;
        if(ticket.status === 'NEW') {
            change.cancelReason = input.reason;
        } else { 
            change.reopenReason = input.reason;
        }
    }

    if (transition.requires === 'summary'){
        if(!input.summary){
            throw new HttpError(400, 'Summary required');
        }
        description = input.summary;
        change.resolutionSummary = input.summary;
    }

    if (input.toStatus === 'NEW') {
        change.assigneeId = null;
    }
    if(input.toStatus === 'CLOSED') {
        change.closedAt = new Date();
    }

    return ticketRepository.saveTransition(ticket.id, change, {
        ticketId: ticket.id,
        authorId: user.id,
        status: input.toStatus,
        description,
    });
}