import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIcon } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { EmptyState } from '../../../../commons/components/empty-state/empty-state';
import { ErrorState } from '../../../../commons/components/error-state/error-state';
import { LoadingState } from '../../../../commons/components/loading-state/loading-state';
import { toRequestState } from '../../../../commons/models/request-state';
import { defaultServiceFilters } from '../../client.models';
import type { NamedEntity, ServiceSummary } from '../../client.models';
import { ClientService } from '../../client.service';
import { ServiceCard } from '../../components/service-card/service-card';

@Component({
  selector: 'app-service-browser',
  imports: [
    ReactiveFormsModule, MatButtonModule, MatFormFieldModule, MatIcon, MatInputModule,
    EmptyState, ErrorState, LoadingState, ServiceCard,
  ],
  templateUrl: './service-browser.html',
  styleUrl: './service-browser.scss',
})
export class ServiceBrowser {
  private readonly api = inject(ClientService);
  private readonly filters = signal({ ...defaultServiceFilters });
  protected readonly filterError = signal('');
  protected readonly categories = toRequestState<NamedEntity[]>(() => this.api.url('categories'));
  protected readonly services = toRequestState<ServiceSummary[]>(() => this.api.servicesUrl(this.filters()));
  protected readonly form = inject(FormBuilder).nonNullable.group({
    search: ['', Validators.maxLength(200)],
    categoryId: '',
    availability: '',
    minPrice: new FormControl<number | null>(null, Validators.min(0)),
    maxPrice: new FormControl<number | null>(null, Validators.min(0)),
    minRating: new FormControl<number | null>(null, [Validators.min(0), Validators.max(5)]),
    latitude: new FormControl<number | null>(null, [Validators.min(-90), Validators.max(90)]),
    longitude: new FormControl<number | null>(null, [Validators.min(-180), Validators.max(180)]),
    maxDistanceKm: new FormControl<number | null>(null, Validators.min(0)),
    sort: 'name',
  });

  protected applyFilters(): void {
    this.filterError.set('');
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.filterError.set('Check the highlighted filter fields.');
      return;
    }
    const filters = this.form.getRawValue();
    if (filters.minPrice !== null && filters.maxPrice !== null && filters.minPrice > filters.maxPrice) {
      this.filterError.set('Minimum price cannot exceed maximum price.');
      return;
    }
    if ((filters.latitude === null) !== (filters.longitude === null)) {
      this.filterError.set('Enter both latitude and longitude to filter by proximity.');
      return;
    }
    if (filters.maxDistanceKm !== null && filters.latitude === null) {
      this.filterError.set('Enter coordinates before setting a maximum distance.');
      return;
    }
    this.filters.set({ ...filters, search: filters.search.trim() });
  }

  protected clearFilters(): void {
    this.form.reset(defaultServiceFilters);
    this.filterError.set('');
    this.filters.set({ ...defaultServiceFilters });
  }
}
