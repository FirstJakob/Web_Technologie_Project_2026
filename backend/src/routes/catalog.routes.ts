import { Router } from 'express';
import { catalogRepository } from '../domains/catalog/catalog-repository.ts';
import { getService, listServices } from '../domains/catalog/catalog-service.ts';
import { readId } from '../domains/commons/input.ts';
import { requireRole } from '../middleware/authentication.ts';
import { HttpError } from '../middleware/http-error.ts';

export const catalogRouter = Router({ mergeParams: true });

catalogRouter.get('/categories', requireRole('CLIENT'), async (request, response) => {
  if (!request.auth) {
    throw new HttpError(401, 'Authentication required.');
  }
  response.json(await catalogRepository.findCategories(request.auth.tenantId));
});

catalogRouter.get('/services', requireRole('CLIENT'), async (request, response) => {
  if (!request.auth) {
    throw new HttpError(401, 'Authentication required.');
  }
  response.json(await listServices(request.auth.tenantId, request.query));
});

catalogRouter.get('/services/:serviceId', requireRole('CLIENT'), async (request, response) => {
  if (!request.auth) {
    throw new HttpError(401, 'Authentication required.');
  }
  response.json(await getService(request.auth.tenantId, readId(request.params['serviceId'], 'service')));
});
