import { Router } from 'express';
import { healthRouter } from './health.routes.ts';
import { authenticationRouter } from './authentication.routes.ts';
import { roleSessionRouter } from './role-session.routes.ts';
import { authenticate, requireTenant } from '../middleware/authentication.ts';
import { ticketRouter } from './ticket.routes.ts';
import { catalogRouter } from './catalog.routes.ts';
import { prisma } from '../config/database.ts';

export const apiRouter = Router();
const tenantRouter = Router({ mergeParams: true });

apiRouter.use('/health', healthRouter);
apiRouter.use('/auth', authenticationRouter);
apiRouter.use('/tenants/:tenantId', authenticate, requireTenant, tenantRouter);
tenantRouter.use(roleSessionRouter);
tenantRouter.use(catalogRouter);
tenantRouter.use('/tickets', ticketRouter);

apiRouter.get("/test-db", async (_req, res) => {
    const userCount = await prisma.user.count();
    res.json({
        message:
            userCount === 0
                ? "No users have been added yet."
                : "Some users have been added to the database.",
        userCount,
    });
});
