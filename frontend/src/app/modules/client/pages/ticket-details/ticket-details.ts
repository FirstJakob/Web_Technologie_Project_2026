import { DatePipe, DecimalPipe, TitleCasePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import type { Observable } from 'rxjs';
import { ErrorState } from '../../../../commons/components/error-state/error-state';
import { LoadingState } from '../../../../commons/components/loading-state/loading-state';
import { toRequestState } from '../../../../commons/models/request-state';
import type { TicketAction, TicketDetails as TicketDetailsModel } from '../../client.models';
import { ClientService, clientErrorMessage } from '../../client.service';

@Component({
  selector: 'app-client-ticket-details',
  imports: [
    DatePipe, DecimalPipe, TitleCasePipe, ReactiveFormsModule, MatButtonModule, MatFormFieldModule,
    MatInputModule, MatSnackBarModule, RouterLink, ErrorState, LoadingState,
  ],
  templateUrl: './ticket-details.html',
  styleUrl: './ticket-details.scss',
})
export class TicketDetails {
  private readonly api = inject(ClientService);
  private readonly route = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);
  private readonly snackBar = inject(MatSnackBar);
  private readonly params = toSignal(this.route.paramMap, { initialValue: this.route.snapshot.paramMap });
  private readonly builder = inject(FormBuilder).nonNullable;
  protected readonly ticket = toRequestState<TicketDetailsModel>(() =>
    this.api.url(`tickets/${encodeURIComponent(this.params().get('ticketId') ?? '')}`));
  protected readonly selectedAction = signal<TicketAction | null>(null);
  protected readonly submitting = signal(false);
  protected readonly formError = signal('');
  protected readonly actionForm = this.builder.group({
    reason: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(2000)]],
  });
  protected readonly reviewForm = this.builder.group({
    rating: [5, [Validators.required, Validators.min(1), Validators.max(5)]],
    comment: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(2000)]],
  });

  protected actionLabel(action: TicketAction): string {
    switch (action.action) {
      case 'reject or cancel': return 'Cancel ticket';
      case 'reopen': return 'Reopen ticket';
      case 'confirm': return 'Confirm completion';
      default: return action.action;
    }
  }

  protected chooseAction(action: TicketAction): void {
    this.formError.set('');
    this.actionForm.reset();
    this.selectedAction.set(action);
  }

  protected confirmAction(): void {
    const state = this.ticket.state();
    const selected = this.selectedAction();
    if (this.submitting() || state.status !== 'data' || !selected) {
      return;
    }
    const action = state.data.allowedActions.find(item =>
      item.action === selected.action && item.toStatus === selected.toStatus);
    if (!action) {
      this.refresh();
      return;
    }
    if (action.requires === 'reason' && this.actionForm.invalid) {
      this.actionForm.markAllAsTouched();
      return;
    }
    this.save(
      this.api.transitionTicket(state.data.id, action, this.actionForm.getRawValue().reason),
      'Ticket updated.',
    );
  }

  protected submitReview(): void {
    const state = this.ticket.state();
    if (this.submitting() || state.status !== 'data' || !state.data.canReview) {
      return;
    }
    if (this.reviewForm.invalid) {
      this.reviewForm.markAllAsTouched();
      return;
    }
    const { rating, comment } = this.reviewForm.getRawValue();
    this.save(this.api.submitReview(state.data.id, rating, comment), 'Your review was submitted.');
  }

  protected refresh(): void {
    this.selectedAction.set(null);
    this.formError.set('');
    this.ticket.retry();
  }

  private save(request: Observable<TicketDetailsModel>, message: string): void {
    this.formError.set('');
    this.submitting.set(true);
    request.pipe(
      takeUntilDestroyed(this.destroyRef),
      finalize(() => this.submitting.set(false)),
    ).subscribe({
      next: () => {
        this.selectedAction.set(null);
        this.actionForm.reset();
        this.reviewForm.reset();
        this.snackBar.open(message, 'Close', { duration: 5000 });
        this.ticket.retry();
      },
      error: (error: unknown) => {
        this.formError.set(clientErrorMessage(error));
        if (error instanceof HttpErrorResponse && error.status === 409) {
          this.selectedAction.set(null);
          this.ticket.retry();
        }
      },
    });
  }
}
