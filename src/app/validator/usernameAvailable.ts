import { AbstractControl } from '@angular/forms';
import { of } from 'rxjs';
import { delay, map } from 'rxjs/operators';

export function usernameAvailable(control: AbstractControl) {
  const forbiddenUsernames = ['admin', 'superuser'];
  return of(forbiddenUsernames.includes(control.value)).pipe(
    delay(1000),
    map(isTaken => (isTaken ? { usernameTaken: true } : null))
  );
}
