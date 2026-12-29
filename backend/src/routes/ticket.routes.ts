import { Router } from 'express';
import { getAssignedTicket, getAssignedTickets, getTicket, transitionTicket } from '../domains/ticket/ticket-service.ts';
import { requireRole } from '../middleware/authentication.ts';
import { HttpError } from '../middleware/http-error.ts';

export const ticketRouter = Router({ mergeParams: true });

function readTicketId(value: unknown) {
    const ticketId = Number(value);
    if(!Number.isSafeInteger(ticketId) || ticketId < 1) {
        throw new HttpError(400, 'Valid ticket required.');
    }

    return ticketId;
}

ticketRouter.use('/mine', requireRole('SERVICE_OWNER'), (_request, response, next) => {
    response.setHeader('Cache-Control', 'no-store');
    next();
});

ticketRouter.get('/mine', async (request, response) => {
    if (!request.auth) throw new HttpError(401, 'Authentication required.');
    response.json(await getAssignedTickets(request.auth));
});

ticketRouter.get('/mine/:ticketId', async (request, response) => {
    if (!request.auth) throw new HttpError(401, 'Authentication required.');
    const id = readTicketId(request.params['ticketId']);
    if (id > 2147483647) throw new HttpError(400, 'Valid ticket required.');
    response.json(await getAssignedTicket(request.auth, id));
});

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
