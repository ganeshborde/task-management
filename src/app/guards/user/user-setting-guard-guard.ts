import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../../services/login/auth-service';

export const userSettingGuardGuard: CanActivateFn = (route, state) => {
   console.log('CanActivateChild → User Settings');

  const auth = inject(AuthService);
  const router = inject(Router);
   // localStorage.removeItem('isLoggedIn');
  return auth.isLoggedIn() ? true : router.parseUrl('/login');
};
