import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { tap } from 'rxjs';
import type { LoginResponse } from '../models/auth';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  //keep the session in memory so reloading requires a new login
  private readonly session = signal<LoginResponse | null>(null);
  private expirationTimer?: ReturnType<typeof setTimeout>;
  readonly user = computed(() => this.session()?.user ?? null);

  login(email: string, password: string) {
    return this.http.post<LoginResponse>('/api/auth/login', { email, password }).pipe(
      tap((response) => {
        clearTimeout(this.expirationTimer);
        this.session.set(response);

        //the api uses seconds but javascript timers use milliseconds
        const expiresAtMilliseconds = response.expiresAt * 1000;
        const millisecondsUntilExpiry = Math.max(0, expiresAtMilliseconds - Date.now());
        this.expirationTimer = setTimeout(() => this.logout(), millisecondsUntilExpiry);
      }),
    );
  }

  getAccessToken(): string | null {
    const session = this.session();
    if (!session) {
      return null;
    }

    const expiresAtMilliseconds = session.expiresAt * 1000;
    if (expiresAtMilliseconds <= Date.now()) {
      this.logout();
      return null;
    }
    return session.accessToken;
  }

  logout(): void {
    clearTimeout(this.expirationTimer);
    this.session.set(null);
    void this.router.navigate(['/login']);
  }
}
