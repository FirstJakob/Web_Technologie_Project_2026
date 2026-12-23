import { Router } from 'express';
import { healthRouter } from './health.routes.ts';
import { authenticationRouter } from './authentication.routes.ts';
import { roleSessionRouter } from './role-session.routes.ts';
import { authenticate, requireTenant } from '../middleware/authentication.ts';
import { ticketRouter } from './ticket.routes.ts';

export const apiRouter = Router();

apiRouter.use('/health', healthRouter);
apiRouter.use('/auth', authenticationRouter);
apiRouter.use('/tenants/:tenantId', authenticate, requireTenant, roleSessionRouter);
apiRouter.use('/tenants/:tenantId/tickets', authenticate, requireTenant, ticketRouter);