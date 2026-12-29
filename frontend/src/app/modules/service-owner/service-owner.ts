import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { ErrorState } from '../../commons/components/error-state/error-state';
import { LoadingState } from '../../commons/components/loading-state/loading-state';
import { ServiceOwnerService } from './service-owner.service';

@Component({
  selector: 'app-service-owner',
  imports: [RouterLink, RouterLinkActive, RouterOutlet, ErrorState, LoadingState],
  providers: [ServiceOwnerService],
  templateUrl: './service-owner.html',
  styleUrl: './service-owner.scss',
})
export class ServiceOwner {
  protected readonly list = inject(ServiceOwnerService).list;
}
