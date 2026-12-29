import { Router } from 'express';
import { getTicket, transitionTicket } from '../domains/ticket/ticket-service.ts';
import { HttpError } from '../middleware/http-error.ts';

export const ticketRouter = Router({ mergeParams: true });

function readTicketId(value: unknown) {
    const ticketId = Number(value);
    if(!Number.isSafeInteger(ticketId) || ticketId < 1) {
        throw new HttpError(400, 'Valid ticket required.');
    }

    return ticketId;
}

ticketRouter.get('/:ticketId', async (request, response) => {
    const user = request.auth;
    if(!user) {
        throw new HttpError(401, 'Authentication required.');
    }
    response.json(await getTicket(user, readTicketId(request.params['ticketId'])));
});

ticketRouter.post('/:ticketId/transitions', async (request, response) => {
    const user = request.auth;
    if(!user) {
        throw new HttpError(401, 'Authentication required.');
    }
    response.json(await transitionTicket(user, readTicketId(request.params['ticketId']), request.body));
});