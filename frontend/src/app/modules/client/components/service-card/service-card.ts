import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import type { ServiceSummary } from '../../client.models';

@Component({
  selector: 'app-service-card',
  imports: [CurrencyPipe, DecimalPipe, MatIcon, RouterLink],
  templateUrl: './service-card.html',
  styleUrl: './service-card.scss',
})
export class ServiceCard {
  readonly service = input.required<ServiceSummary>();
}
