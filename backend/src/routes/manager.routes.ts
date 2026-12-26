import { Router } from "express";
import { requireRole } from "../middleware/authentication.ts";

export const managerRouter = Router({ mergeParams: true });

managerRouter.get(
  "/dashboard",
  requireRole("MANAGER"),
  async (request, response) => {
    //temp return until we have the ticket repository branch in dev
    response.json({ stats: { total: 0 }, tickets: [] });
  },
);
