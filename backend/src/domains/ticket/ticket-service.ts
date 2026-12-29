import { HttpError } from  '../../middleware/http-error.ts';
import { userRepository } from '../user/user-repository.ts';
import type { AuthUser } from '../user/user.ts';
import { ticketRepository } from './ticket-repository.ts';
import type { TicketChanged } from './ticket-repository.ts';
import { findTransition, isTicketStatus, transitions } from './ticket-status.ts';
import type { RequiredInput, TicketStatus } from './ticket-status.ts';
import type { TicketRecord } from './ticket-repository.ts';
import { Priority } from '../../generated/prisma_client/enums.ts';
import { readBody, readId, readRequiredText } from '../commons/input.ts';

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
        throw new HttpError(409, 'Enter a valid status.');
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

export interface AllowedAction {
    action: string;
    toStatus: TicketStatus;
    requires: RequiredInput | null;
}

function mayActOn(user: AuthUser, ticket: TicketRecord) {
    if (user.role === 'CLIENT') {
        return ticket.clientId === user.id;
    }
    if (user.role === 'SERVICE_OWNER') {
        return ticket.assigneeId === user.id;
    }
    return true;
}

function allowedActionsFor(user: AuthUser, ticket: TicketRecord): AllowedAction[] {
    if (!mayActOn(user, ticket)) {
        return [];
    }
    return transitions
    .filter((transition) => transition.from === ticket.status && transition.roles.includes(user.role))
    .map((transition) => ({
        action: transition.action,
        toStatus: transition.to,
        requires: transition.requires ?? null,
    }));
}

function toResponse(user: AuthUser, ticket: TicketRecord) {
    return {
        ...ticket,
        allowedActions: allowedActionsFor(user, ticket),
        canReview: user.role === 'CLIENT' && ticket.clientId === user.id
            && ticket.status === 'RESOLVED' && ticket.review === null,
    };
}

function requireClient(user: AuthUser) {
    if (user.role !== 'CLIENT') {
        throw new HttpError(403, 'Denied access.');
    }
}

export async function listClientTickets(user: AuthUser) {
    requireClient(user);
    const tickets = await ticketRepository.findForClient(user.tenantId, user.id);
    return tickets.map(ticket => ({
        id: ticket.id,
        title: ticket.title,
        service: ticket.service,
        priority: ticket.priority,
        status: ticket.status,
        openedAt: ticket.openedAt,
        updatedAt: ticket.updatedAt,
    }));
}

export async function createTicket(user: AuthUser, body: unknown) {
    requireClient(user);
    const input = readBody(body);
    const priority = Object.values(Priority).find(value => value === input.priority);
    if (!priority) {
        throw new HttpError(400, 'Enter a valid urgency.');
    }

    const ticket = await ticketRepository.createForClient(user.tenantId, user.id, {
        serviceId: readId(input.serviceId, 'service'),
        title: readRequiredText(input.title, 'title', 200),
        description: readRequiredText(input.description, 'description', 2000),
        priority,
    });
    return toResponse(user, ticket);
}

export async function submitReview(user: AuthUser, ticketId: number, body: unknown) {
    requireClient(user);
    const input = readBody(body);
    if (typeof input.rating !== 'number' || !Number.isFinite(input.rating) || input.rating < 1 || input.rating > 5) {
        throw new HttpError(400, 'Rating must be a number between 1 and 5.');
    }
    const comment = readRequiredText(input.comment, 'review', 2000);
    const ticket = await getTicket(user, ticketId);
    if (!ticket.canReview) {
        throw new HttpError(409, 'Only resolved tickets without a review can be reviewed.');
    }

    const saved = await ticketRepository.saveReview(user.tenantId, user.id, ticketId, {
        rating: input.rating,
        comment,
    });
    if (!saved) {
        throw new HttpError(409, 'The ticket changed or already has a review. Reload and try again.');
    }
    return toResponse(user, saved);
}

function mayView(user: AuthUser, ticket: TicketRecord) {
    if (user.role === 'CLIENT') {
        return ticket.clientId === user.id;
    }

    if (user.role === 'SERVICE_OWNER') {
        return ticket.assigneeId === user.id || ticket.assigneeId === null;
    }
    return user.role === 'MANAGER';
}

export async function getTicket(user: AuthUser, ticketId: number) {
    const ticket = await ticketRepository.findById(user.tenantId, ticketId);
    if(!ticket) {
        throw new HttpError(404, 'Ticket not found');
    }
    if(!mayView(user, ticket)) {
        throw new HttpError (403, 'Denied access.');
    }
    return toResponse(user, ticket);
}

export async function transitionTicket(user: AuthUser, ticketId: number, body: unknown) {
    const input = readTransitionInput(body);

    const ticket = await ticketRepository.findById(user.tenantId, ticketId);
    if(!ticket) {
        throw new HttpError(404, 'Ticket not found');
    }
    if(!mayView(user, ticket)) {
        throw new HttpError(403, 'Denied access.');
    }

    const transition = findTransition(ticket.status, input.toStatus);
    if(!transition) {
        throw new HttpError(409, `A ticket status cannot transition from ${ticket.status} to ${input.toStatus}.`);

    }
    if(!transition.roles.includes(user.role)) {
        throw new HttpError(403, 'Denied access.');
    }

    if(!mayActOn(user,ticket)) {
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

    const saved = await ticketRepository.saveTransition(ticket.id, change, {
        ticketId: ticket.id,
        authorId: user.id,
        fromStatus: ticket.status,
        status: input.toStatus,
        description,
    });
    if(!saved) {
        throw new HttpError(409, 'The ticket was already changed by another user. Reload and try again.');
    }
    return toResponse(user,saved);

}
