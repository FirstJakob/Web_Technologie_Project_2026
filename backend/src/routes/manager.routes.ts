import { Router } from "express";
import { requireRole } from "../middleware/authentication.ts";

export const managerRouter = Router({ mergeParams: true });
// mounted in index.ts so it becomes /api/manager/dashboard
managerRouter.get(
  "/dashboard",
  requireRole("MANAGER"),
  async (request, response) => {
    // TODO: Replace when ticket repository branch is in dev.
    response.json({ stats: { total: 0 }, tickets: [] });
  },
);
