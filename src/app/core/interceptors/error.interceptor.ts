import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { NotificationService } from '../services/notification.service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const notifications = inject(NotificationService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      let message = 'Something went wrong. Please try again.';

      if (error.error instanceof ErrorEvent) {
        message = error.error.message;
      } else if (typeof error.error === 'string' && error.error) {
        message = error.error;
      } else if (error.error?.message) {
        message = error.error.message;
      } else if (error.error?.title) {
        message = error.error.title;
      } else if (error.message) {
        message = error.message;
      }

      if (error.status === 401) {
        message = 'Your session has expired. Please sign in again.';
      }

      notifications.error(message);
      return throwError(() => error);
    })
  );
};
