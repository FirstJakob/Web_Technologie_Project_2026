import { Component, inject } from "@angular/core";
import { AuthService } from "../../../../commons/services/auth";
import { toRequestState } from "../../../../commons/models/request-state";
import { LoadingState } from "../../../../commons/components/loading-state/loading-state";
import { ErrorState } from "../../../../commons/components/error-state/error-state";
import { EmptyState } from "../../../../commons/components/empty-state/empty-state";
import {
  type Ticket,
  TicketTriage,
} from "../../components/ticket-triage/ticket-triage";

interface DashboardResponse {
  stats: { total: number };
  tickets: Ticket[];
}

@Component({
  imports: [TicketTriage, LoadingState, ErrorState, EmptyState],
  selector: "app-manager-dashboard",
  styleUrl: "./manager-dashboard.scss",
  templateUrl: "./manager-dashboard.html",
})
export class ManagerDashboard {
  private readonly auth = inject(AuthService);

  // user is AuthUser object which has tenantId which is from login().
  // ! to assert that tenantId is not null
  protected readonly request = toRequestState<DashboardResponse>(
    () => `/api/tenants/${this.auth.user()!.tenantId}/manager/dashboard`,
  );
}
