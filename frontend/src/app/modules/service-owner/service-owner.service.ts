import { httpResource } from '@angular/common/http';
import { computed, inject, Injectable } from '@angular/core';
import { errorMessage, RequestState } from '../../commons/models/request-state';
import { AuthService } from '../../commons/services/auth';
import { Ticket, TicketDetail } from './models/ticket.model';

@Injectable()
export class ServiceOwnerService {
  private readonly user = inject(AuthService).user;

  readonly list = this.request<readonly Ticket[]>(() => '');
  readonly tickets = computed(() => {
    const state = this.list.state();
    return state.status === 'data' ? state.data : [];
  });

  details(selectedId: () => number | undefined) {
    return this.request<TicketDetail>(() => {
      const id = selectedId();
      return id === undefined ? undefined : `/${id}`;
    });
  }

  private request<T>(suffix: () => string | undefined) {
    // Ohne Sitzung oder Auswahl keine Anfrage. Ein Wechsel bricht den vorherigen Abruf ab.
    const resource = httpResource<T>(() => {
      const user = this.user();
      const path = suffix();
      if (user?.role !== 'SERVICE_OWNER' || path === undefined) return undefined;
      return { url: `/api/tenants/${user.tenantId}/tickets/mine${path}` };
    });
    const state = computed<RequestState<T>>(() => {
      if (resource.status() === 'error') {
        return { status: 'error', message: errorMessage(resource.error()) };
      }
      if (!resource.hasValue()) return { status: 'loading' };
      const data = resource.value();
      if (Array.isArray(data) && !data.length) return { status: 'empty' };
      return { status: 'data', data };
    });
    return { state, retry: () => resource.reload() };
  }
}
