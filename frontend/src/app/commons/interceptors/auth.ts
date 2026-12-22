import { HttpErrorResponse } from '@angular/common/http';
import type { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth';

export const authInterceptor: HttpInterceptorFn = (request, next) => {
  const isApiRequest = request.url.startsWith('/api/');
  const isLoginRequest = request.url === '/api/auth/login';
  if (!isApiRequest || isLoginRequest) {
    return next(request);
  }

  const auth = inject(AuthService);
  const token = auth.getAccessToken();
  let authenticatedRequest = request;
  if (token) {
    authenticatedRequest = request.clone({
      setHeaders: { Authorization: `Bearer ${token}` },
    });
  }

  return next(authenticatedRequest).pipe(
    catchError((error: unknown) => {
      const isUnauthorized = error instanceof HttpErrorResponse && error.status === 401;
      if (isUnauthorized && token) {
        //only clear the session that sent this request
        if (auth.getAccessToken() === token) {
          auth.logout();
        }
      }
      return throwError(() => error);
    }),
  );
};
