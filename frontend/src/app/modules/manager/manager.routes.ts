import { Routes } from "@angular/router";
import { ManagerDashboard } from "./pages/dashboard/manager-dashboard";

export default [
  {
    path: "",
    title: "Manager",
    component: ManagerDashboard,
    data: {
      description: "Manage team members and oversee ticket assignments.",
    },
  },
] satisfies Routes;
