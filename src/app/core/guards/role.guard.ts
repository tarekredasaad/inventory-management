import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { NotificationService } from '../services/notification.service';

export const roleGuard = (roles: string | string[]): CanActivateFn => {
  return () => {
    const auth = inject(AuthService);
    const router = inject(Router);
    const notifications = inject(NotificationService);

    if (auth.hasRole(roles)) {
      return true;
    }

    notifications.error('You do not have permission to access this page.');
    return router.createUrlTree(['/dashboard']);
  };
};
