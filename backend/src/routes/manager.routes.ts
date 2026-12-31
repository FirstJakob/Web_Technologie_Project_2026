import { Router } from "express";
import { requireRole } from "../middleware/authentication.ts";
import { HttpError } from "../middleware/http-error.ts";
import { getManagerDashboard } from "../domains/ticket/ticket-service.ts";

export const managerRouter = Router({ mergeParams: true });
// mounted in index.ts so it becomes /api/manager/dashboard
managerRouter.get(
  "/dashboard",
  requireRole("MANAGER"),
  async (request, response) => {
    const user = request.auth;
    if (!user) {
      throw new HttpError(401, "Authentication required.");
    }
    response.json(await getManagerDashboard(user));
  },
);
