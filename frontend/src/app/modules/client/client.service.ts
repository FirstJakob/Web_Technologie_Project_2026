import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { errorMessage } from '../../commons/models/request-state';
import { AuthService } from '../../commons/services/auth';
import type { ServiceFilters, TicketAction, TicketDetails, TicketInput } from './client.models';

@Injectable({ providedIn: 'root' })
export class ClientService {
  private readonly http = inject(HttpClient);
  private readonly auth = inject(AuthService);

  url(path: string): string {
    return `/api/tenants/${this.auth.user()?.tenantId}/${path}`;
  }

  servicesUrl(filters: ServiceFilters): string {
    let params = new HttpParams();
    for (const [key, value] of Object.entries(filters)) {
      if (value !== '' && value !== null) {
        params = params.set(key, String(value));
      }
    }
    return `${this.url('services')}?${params.toString()}`;
  }

  createTicket(input: TicketInput) {
    return this.http.post<TicketDetails>(this.url('tickets'), input);
  }

  transitionTicket(id: number, action: TicketAction, reason: string) {
    const body = action.requires === 'reason'
      ? { toStatus: action.toStatus, reason: reason.trim() }
      : { toStatus: action.toStatus };
    return this.http.post<TicketDetails>(this.url(`tickets/${id}/transitions`), body);
  }

  submitReview(id: number, rating: number, comment: string) {
    return this.http.post<TicketDetails>(this.url(`tickets/${id}/reviews`), {
      rating,
      comment: comment.trim(),
    });
  }
}

export function clientErrorMessage(error: unknown): string {
  if (error instanceof HttpErrorResponse && (error.status === 400 || error.status === 409)) {
    const body: unknown = error.error;
    if (typeof body === 'object' && body !== null && 'message' in body && typeof body.message === 'string') {
      return body.message;
    }
  }
  return errorMessage(error);
}
