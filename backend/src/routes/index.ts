import { Router } from 'express';
import { healthRouter } from './health.routes.ts';
import { authenticationRouter } from './authentication.routes.ts';
import { roleSessionRouter } from './role-session.routes.ts';
import { authenticate, requireTenant } from '../middleware/authentication.ts';
import { ticketRouter } from './ticket.routes.ts';
import { prisma } from '../config/database.ts';
import { managerRouter } from "./manager.routes.ts";

export const apiRouter = Router();

apiRouter.use('/health', healthRouter);
apiRouter.use('/auth', authenticationRouter);
apiRouter.use('/tenants/:tenantId', authenticate, requireTenant, roleSessionRouter);
apiRouter.use('/tenants/:tenantId/tickets', authenticate, requireTenant, ticketRouter);

apiRouter.use(
  "/tenants/:tenantId/manager",
  authenticate,
  requireTenant,
  managerRouter,
);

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
