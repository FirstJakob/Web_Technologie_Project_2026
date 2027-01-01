import { Router } from 'express';
import { createReport } from '../domains/report/report-service.ts';
import { HttpError } from '../middleware/http-error.ts';

export const reportRouter = Router({ mergeParams: true });

reportRouter.get('/:metric', async (request,response) => {
    const user = request.auth;
    if(!user) {
        throw new HttpError(401, 'Authentication required');
    }
    response.setHeader('Cache-Control', 'no-store');
    response.json(await createReport(user, request.params['metric'], request.query));
});
