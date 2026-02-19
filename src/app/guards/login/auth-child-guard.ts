import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../../services/login/auth-service';

export const authChildGuard: CanActivateFn = (route, state) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  console.log('CanActivateChild running');

  return auth.isLoggedIn() ? true : router.parseUrl('/login');
};
