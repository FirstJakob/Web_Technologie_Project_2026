import { DatePipe, TitleCasePipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { Ticket } from '../../models/ticket.model';

@Component({
  selector: 'app-ticket-details',
  imports: [DatePipe, TitleCasePipe, MatButtonModule, MatIcon],
  templateUrl: './ticket-details.html',
  styleUrl: './ticket-details.scss',
})
export class TicketDetails {
  readonly ticket = input.required<Ticket>();
}
