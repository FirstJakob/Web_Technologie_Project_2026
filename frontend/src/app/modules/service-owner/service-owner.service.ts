import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { mockTickets } from './mocks/tickets.mock';
import { Ticket } from './models/ticket.model';

@Injectable({ providedIn: 'root' })
export class ServiceOwnerService {
  getTickets(): Observable<readonly Ticket[]> {
    return of(mockTickets);
  }
}
