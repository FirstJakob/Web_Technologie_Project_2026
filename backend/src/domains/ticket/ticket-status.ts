import { TicketStatus } from './ticket-status';
import type { UserRole } from '../user/user.ts'

export const ticketStatuses = [
    'NEW',
    'ASSIGNED',
    'IN_PROGRESS',
    'ON_HOLD',
    'RESOLVED',
    'CLOSED',
] as const;

export type TicketStatus = typeof ticketStatuses[number];

export function isTicketStatus(value: unknown): value is TicketStatus {
    return ticketStatuses.some((status) => status === value);

}


export type RequiredInput = 'reason' | 'summary' | 'assignee';

export interface Transition {
    from: TicketStatus;
    to: TicketStatus;
    action: string;
    roles: UserRole[];
    requires?: RequiredInput;
}


//shared transition table
export const transitions: Transition[] = [

    { from: 'NEW', to: 'ASSIGNED', action: 'assign', roles: ['MANAGER'], requires:'assignee'},
    { from: 'NEW', to: 'CLOSED', action: 'reject or cancel', roles: ['MANAGER', 'CLIENT'], requires:'reason'},
    
    { from: 'ASSIGNED', to: 'IN_PROGRESS', action: 'start', roles: ['SERVICE_OWNER']},
    { from: 'ASSIGNED', to: 'NEW', action: 'unassign or unclaim', roles: ['MANAGER', 'SERVICE_OWNER']},
    { from: 'ASSIGNED', to: 'ON_HOLD', action: 'pause', roles: ['SERVICE_OWNER']},
    { from: 'ASSIGNED', to: 'CLOSED', action: 'close', roles: ['SERVICE_OWNER']},

    { from: 'IN_PROGRESS', to:'RESOLVED', action: 'complete', roles: ['SERVICE_OWNER'], requires: 'summary'},
    { from: 'IN_PROGRESS', to:'ON_HOLD', action: 'pause', roles: ['SERVICE_OWNER']},
    { from: 'IN_PROGRESS', to:'ASSIGNED', action: 'escalate', roles: ['SERVICE_OWNER']},
    { from: 'IN_PROGRESS', to:'CLOSED', action: 'close', roles: ['SERVICE_OWNER']},

    { from: 'ON_HOLD', to: 'IN_PROGRESS', action: 'resume', roles: ['SERVICE_OWNER']},
    { from: 'ON_HOLD', to: 'CLOSED', action: 'close', roles: ['SERVICE_OWNER']},

    { from: 'RESOLVED', to: 'CLOSED', action: 'confirm', roles: ['CLIENT']},
    { from: 'RESOLVED', to: 'IN_PROGRESS', action: 'reopen', roles: ['CLIENT'], requires: 'reason'},

];

export function findTransition(from: TicketStatus, to: TicketStatus): Transition | undefined {
    return transitions.find((transition) => transition.from === from && transition.to === to);
}