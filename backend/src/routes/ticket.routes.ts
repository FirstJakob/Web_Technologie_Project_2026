import { Router } from 'express';
import { transitionTicket } from '../domains/ticket/ticket-service.ts';
import { HttpError } from '../middleware/http-error.ts';

export const ticketRouter = Router({ mergeParams: true });

ticketRouter.post('/:ticketId/transitions', async (request, response) => {
    const user = request.auth;
    if(!user) {
        throw new HttpError(401, 'Authentication required.');
    }

    const ticketId = Number(request.params['ticketId']);
    if(!Number.isSafeInteger(ticketId) || ticketId < 1) {
        throw new HttpError(400, 'Valid ticket required.');

    }
    response.json(await transitionTicket(user, ticketId, request.body));
});