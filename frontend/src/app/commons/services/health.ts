import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, map, of } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class HealthService {
  private readonly http = inject(HttpClient);

  check() {
    return this.http.get<{ status: string }>('/api/health', { timeout: 5000 }).pipe(
      map((response) => response.status === 'ok'),
      catchError(() => of(false)),
    );
  }
}
