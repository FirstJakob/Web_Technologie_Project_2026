import { CurrencyPipe, DatePipe, DecimalPipe, TitleCasePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIcon } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { ErrorState } from '../../../../commons/components/error-state/error-state';
import { LoadingState } from '../../../../commons/components/loading-state/loading-state';
import { toRequestState } from '../../../../commons/models/request-state';
import type { ServiceDetails as ServiceDetailsModel, TicketOptions } from '../../client.models';
import { ClientService, clientErrorMessage } from '../../client.service';

@Component({
  selector: 'app-service-details',
  imports: [
    CurrencyPipe, DatePipe, DecimalPipe, TitleCasePipe, ReactiveFormsModule, MatButtonModule,
    MatFormFieldModule, MatIcon, MatInputModule, MatSnackBarModule, RouterLink, ErrorState, LoadingState,
  ],
  templateUrl: './service-details.html',
  styleUrl: './service-details.scss',
})
export class ServiceDetails {
  private readonly api = inject(ClientService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly snackBar = inject(MatSnackBar);
  private readonly destroyRef = inject(DestroyRef);
  private readonly params = toSignal(this.route.paramMap, { initialValue: this.route.snapshot.paramMap });
  protected readonly service = toRequestState<ServiceDetailsModel>(() =>
    this.api.url(`services/${encodeURIComponent(this.params().get('serviceId') ?? '')}`));
  protected readonly options = toRequestState<TicketOptions>(() => this.api.url('tickets/options'));
  protected readonly submitting = signal(false);
  protected readonly formError = signal('');
  protected readonly form = inject(FormBuilder).nonNullable.group({
    title: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(200)]],
    description: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(2000)]],
    priority: ['', Validators.required],
  });

  protected requestService(): void {
    const state = this.service.state();
    if (this.submitting() || state.status !== 'data' || !state.data.availability) {
      return;
    }
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const input = this.form.getRawValue();
    this.formError.set('');
    this.submitting.set(true);
    this.api.createTicket({
      serviceId: state.data.id,
      title: input.title.trim(),
      description: input.description.trim(),
      priority: input.priority,
    }).pipe(
      takeUntilDestroyed(this.destroyRef),
      finalize(() => this.submitting.set(false)),
    ).subscribe({
      next: ticket => {
        this.form.reset();
        this.snackBar.open('Your service request was created.', 'Close', { duration: 5000 });
        void this.router.navigate(['/client/tickets', ticket.id]);
      },
      error: (error: unknown) => {
        this.formError.set(clientErrorMessage(error));
        if (error instanceof HttpErrorResponse && error.status === 409) {
          this.service.retry();
        }
      },
    });
  }
}
