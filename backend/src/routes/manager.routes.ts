import { Router } from "express";
import { requireRole } from "../middleware/authentication.ts";
import tempTickets from "../../../frontend/src/app/modules/manager/tempTickets.json" with { type: "json" };

export const managerRouter = Router({ mergeParams: true });
// mounted in index.ts so it becomes /api/manager/dashboard
managerRouter.get(
  "/dashboard",
  requireRole("MANAGER"),
  async (request, response) => {
    // TODO: Replace when ticket repository branch is in dev.
    response.json({
      stats: { total: tempTickets.length },
      tickets: tempTickets,
    });
  },
);
