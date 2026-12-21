import { Router } from 'express';
import { healthRouter } from './health.routes.ts';
import { prisma } from '../config/database.ts';

export const apiRouter = Router();

apiRouter.use('/health', healthRouter);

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