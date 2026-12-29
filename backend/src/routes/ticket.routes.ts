import { Router } from 'express';
import {
    createTicket,
    getTicket,
    listClientTickets,
    submitReview,
    transitionTicket,
} from '../domains/ticket/ticket-service.ts';
import { HttpError } from '../middleware/http-error.ts';
import { readId } from '../domains/commons/input.ts';
import { requireRole } from '../middleware/authentication.ts';
import { ticketStatuses } from '../domains/ticket/ticket-status.ts';
import { Priority } from '../generated/prisma_client/enums.ts';

export const ticketRouter = Router({ mergeParams: true });

ticketRouter.get('/options', requireRole('CLIENT'), (_request, response) => {
    response.json({ statuses: ticketStatuses, priorities: Object.values(Priority) });
});

ticketRouter.get('/', requireRole('CLIENT'), async (request, response) => {
    if (!request.auth) {
        throw new HttpError(401, 'Authentication required.');
    }
    response.json(await listClientTickets(request.auth));
});

ticketRouter.post('/', requireRole('CLIENT'), async (request, response) => {
    if (!request.auth) {
        throw new HttpError(401, 'Authentication required.');
    }
    const ticket = await createTicket(request.auth, request.body);
    response.location(`${request.baseUrl}/${ticket.id}`).status(201).json(ticket);
});

ticketRouter.get('/:ticketId', async (request, response) => {
    const user = request.auth;
    if(!user) {
        throw new HttpError(401, 'Authentication required.');
    }
    response.json(await getTicket(user, readId(request.params['ticketId'], 'ticket')));
});

ticketRouter.post('/:ticketId/reviews', requireRole('CLIENT'), async (request, response) => {
    if (!request.auth) {
        throw new HttpError(401, 'Authentication required.');
    }
    const ticket = await submitReview(request.auth, readId(request.params['ticketId'], 'ticket'), request.body);
    response.status(201).json(ticket);
});

ticketRouter.post('/:ticketId/transitions', async (request, response) => {
    const user = request.auth;
    if(!user) {
        throw new HttpError(401, 'Authentication required.');
    }
    response.json(await transitionTicket(user, readId(request.params['ticketId'], 'ticket'), request.body));
});
